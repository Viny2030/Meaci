from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, JSONResponse
from sqlalchemy.orm import Session
from sqlalchemy import func, or_, text
from contextlib import asynccontextmanager
from typing import Optional
import os
from pathlib import Path

from .models import (
    get_db, crear_tablas, SessionLocal, DATABASE_URL, engine,
    Caso, Empresa, Resolucion, PresenciaAR, Alerta, Novedad
)

import json as _json
import re as _re


def _normalizar_cuit(cuit: str) -> str:
    """Deja solo dígitos. Devuelve '' si el resultado no tiene 11 dígitos."""
    limpio = _re.sub(r"\D", "", cuit or "")
    return limpio if len(limpio) == 11 else ""


def _cuit_valido(cuit: str) -> bool:
    """Valida el dígito verificador AFIP (módulo 11). Espera 11 dígitos."""
    if len(cuit) != 11 or not cuit.isdigit():
        return False
    mult = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2]
    s = sum(int(d) * m for d, m in zip(cuit[:10], mult))
    v = 11 - (s % 11)
    if v == 11:
        v = 0
    if v == 10:
        return False
    return v == int(cuit[10])


def _buscar_empresa_por_cuit(db: Session, cuit: str):
    """Busca una Empresa cuyo cuits_ar contenga el CUIT EXACTO (no substring).

    Usa ilike como pre-filtro barato en SQL y luego valida con match exacto
    contra la lista deserializada, para evitar falsos positivos como
    '3054' matcheando '30546675813'.
    """
    cuit = _normalizar_cuit(cuit)
    if not cuit:
        return None
    candidatas = db.query(Empresa).filter(Empresa.cuits_ar.ilike(f"%{cuit}%")).all()
    for e in candidatas:
        try:
            if cuit in _json.loads(e.cuits_ar or "[]"):
                return e
        except (ValueError, TypeError):
            continue
    return None


# ── LIFESPAN (reemplaza on_event deprecated) ──────────────────────────────────

def _run_cron():
    """Corre el ciclo diario del MEACI — llamado por APScheduler."""
    import logging
    import json
    log = logging.getLogger("meaci.cron")
    log.info("[cron] Ciclo diario iniciado")

    db = SessionLocal()
    try:
        # 1. Verificar presencia AR (log + preparación para Fase 2)
        from .models import Empresa, Alerta, Resolucion
        empresas_ar = db.query(Empresa).filter(
            Empresa.presencia_argentina == True,
            Empresa.cuits_ar != "[]",
        ).all()
        log.info(f"[cron] {len(empresas_ar)} empresas con CUIT AR verificadas")

        # 2. Generar alertas para empresas sin alerta activa
        nuevas = 0
        for emp in db.query(Empresa).filter(Empresa.presencia_argentina == True).all():
            existe = db.query(Alerta).filter(
                Alerta.empresa_id == emp.id,
                Alerta.plataforma == "contratos_v2",
                Alerta.activa == True,
            ).first()
            if existe:
                continue
            casos = (
                db.query(Caso)
                .join(Resolucion)
                .filter(Resolucion.empresa_id == emp.id)
                .all()
            )
            if not casos:
                continue
            c = casos[0]
            db.add(Alerta(
                empresa_id=emp.id,
                plataforma="contratos_v2",
                tipo_alerta="sancionada_ocde",
                nivel="alta" if (c.monto_total_usd or 0) > 500 else "media",
                descripcion=(
                    f"{emp.nombre_matriz} sancionada en caso {c.nombre_caso} "
                    f"({c.anio_resolucion}) — USD {c.monto_total_usd}M. "
                    f"Filiales AR: {', '.join(json.loads(emp.filiales_ar or '[]')) or 'sin razón social cargada'}"
                ),
                datos_extra=json.dumps({
                    "caso_id": c.id,
                    "cuits_ar": emp.cuits_ar,
                    "paises": c.paises,
                }),
            ))
            nuevas += 1

        db.commit()
        log.info(
            f"[cron] Listo — alertas nuevas: {nuevas} | "
            f"total activas: {db.query(Alerta).filter(Alerta.activa == True).count()}"
        )

        # 3. Casos nuevos del DOJ: se GUARDAN en la tabla "novedades" para
        #    revisión, junto con los DPAs de la SFO (visible en /api/novedades y en
    #    la página). No se cargan
        #    como casos: eso sigue siendo manual, después de verificar.
        _detectar_novedades(db, log)
    except Exception as e:
        db.rollback()
        logging.getLogger("meaci.cron").error(f"[cron] ERROR: {e}")
    finally:
        db.close()


ESTADO_NOVEDADES = {"ultima_revision": None, "error": None}


def _detectar_novedades(db, log):
    from datetime import datetime, timezone
    try:
        from scraper.novedades import detectar_novedades
        nombres = [n for (n,) in db.query(Empresa.nombre_matriz).all()] + \
                  [n for (n,) in db.query(Caso.nombre_caso).all()]
        urls = {u for (u,) in db.query(Resolucion.url_fuente).filter(Resolucion.url_fuente.isnot(None)).all()}
        urls |= {u for (u,) in db.query(Novedad.url).all()}
        nuevas = detectar_novedades(nombres, urls)
        for n in nuevas:
            db.add(Novedad(**n))
        db.commit()
        ESTADO_NOVEDADES.update(ultima_revision=datetime.now(timezone.utc).isoformat(), error=None)
        log.info(f"[cron] Novedades DOJ: {len(nuevas)} nuevas para revisar")
    except Exception as e:
        db.rollback()
        ESTADO_NOVEDADES.update(error=str(e)[:300])
        log.error(f"[cron] Error al verificar casos DOJ: {e}")


def _novedades_al_iniciar():
    import logging
    db = SessionLocal()
    try:
        _detectar_novedades(db, logging.getLogger("meaci.cron"))
    finally:
        db.close()


def _migrar_nota_analisis():
    """Agrega la columna novedades.nota_analisis si la tabla ya existía sin ella
    (crear_tablas() con create_all() sólo crea tablas nuevas, no altera las
    existentes). Funciona tanto en Postgres (Railway) como en SQLite local."""
    try:
        with engine.connect() as conn:
            if engine.dialect.name == "postgresql":
                conn.execute(text(
                    "ALTER TABLE novedades ADD COLUMN IF NOT EXISTS nota_analisis TEXT"
                ))
                conn.commit()
            else:
                cols = conn.execute(text("PRAGMA table_info(novedades)")).fetchall()
                if not any(col[1] == "nota_analisis" for col in cols):
                    conn.execute(text("ALTER TABLE novedades ADD COLUMN nota_analisis TEXT"))
                    conn.commit()
    except Exception as e:
        import logging
        logging.getLogger("meaci.migracion").warning(f"No se pudo migrar nota_analisis: {e}")


@asynccontextmanager
async def lifespan(app: FastAPI):
    import logging
    from apscheduler.schedulers.background import BackgroundScheduler

    # ── Startup ────────────────────────────────────────────────────────────────
    crear_tablas()
    _migrar_nota_analisis()

    # Seed inicial si la DB está vacía
    db = next(get_db())
    try:
        if db.query(Caso).count() == 0:
            import sys
            sys.path.insert(0, str(Path(__file__).parent.parent))
            from data.ocde_seed import seed
            seed()
    finally:
        db.close()

    # Scheduler diario a las 06:00 hora Argentina
    scheduler = BackgroundScheduler(timezone="America/Argentina/Buenos_Aires")
    scheduler.add_job(
        _run_cron,
        trigger="cron",
        hour=6,
        minute=0,
        id="ciclo_diario",
        replace_existing=True,
    )
    # Alertas al arrancar: si la base es efímera (SQLite dentro del contenedor),
    # cada deploy la recrea vacía y las alertas recién volvían a las 06:00.
    db = SessionLocal()
    try:
        scheduler_alertas = db.query(Alerta).count() == 0
    finally:
        db.close()

    # Una revisión de novedades al arrancar (en segundo plano, no demora el inicio)
    if scheduler_alertas:
        # El ciclo completo genera las alertas y además revisa novedades
        scheduler.add_job(_run_cron, id="ciclo_inicio", replace_existing=True)
    elif os.getenv("MEACI_NOVEDADES_AL_INICIAR", "1") == "1":
        scheduler.add_job(_novedades_al_iniciar, id="novedades_inicio", replace_existing=True)
    scheduler.start()
    logging.getLogger("meaci").info("[scheduler] Cron diario activo — dispara a las 06:00 AR")

    yield

    # ── Shutdown ────────────────────────────────────────────────────────────────
    scheduler.shutdown(wait=False)
    logging.getLogger("meaci").info("[scheduler] Cron detenido")


app = FastAPI(
    title="MEACI — Monitor de Empresas Argentinas en Casos Internacionales",
    description="Ph.D. Vicente H. Monteverde · Algoritmos contra la Corrupción",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "OPTIONS"],
    allow_headers=["*"],
)


# ── FRONTEND ──────────────────────────────────────────────────────────────────

frontend_path = Path(__file__).parent.parent / "frontend"

@app.get("/", include_in_schema=False)
async def root():
    index = frontend_path / "index.html"
    if index.exists():
        return FileResponse(str(index))
    return {"mensaje": "MEACI API activa — ver /docs"}


# ── RESUMEN GLOBAL ────────────────────────────────────────────────────────────

# OCDE (2026), "Sanctioning foreign bribery through multijurisdictional
# resolutions", publicado el 25-may-2026 (resumen ejecutivo y sección 4.3.6).
INFORME_OCDE = {
    "casos": 31,
    "resoluciones": 114,
    "resoluciones_no_judiciales": 113,
    "jurisdicciones": 12,
    "entidades_sancionadas_min": 74,
    "sanciones_usd_millones_constantes_2024": 33700,
    "lado_demanda_usd_millones_constantes_2024": 12600,
    "periodo": "dic-2008 a mar-2026",
    "url": "https://www.oecd.org/en/publications/sanctioning-foreign-bribery-through-multijurisdictional-resolutions_48ff398e-en.html",
}


@app.get("/api/resumen", tags=["Resumen"])
def resumen(db: Session = Depends(get_db)):
    total_casos       = db.query(Caso).count()
    total_empresas    = db.query(Empresa).count()
    con_presencia_ar  = db.query(Empresa).filter(Empresa.presencia_argentina == True).count()
    total_resoluciones = db.query(Resolucion).count()
    monto_total       = db.query(func.sum(Caso.monto_total_usd)).scalar() or 0
    alertas_activas   = db.query(Alerta).filter(Alerta.activa == True).count()

    return {
        "total_casos": total_casos,
        "total_empresas": total_empresas,
        "con_presencia_argentina": con_presencia_ar,
        "total_resoluciones": total_resoluciones,
        "monto_total_usd_millones": round(monto_total, 1),
        "alertas_activas": alertas_activas,
        # Cifras oficiales del informe (para no confundirlas con lo cargado acá)
        "informe_ocde": INFORME_OCDE,
        "nota": (
            "total_resoluciones y monto_total_usd_millones describen la base del MEACI: "
            "resoluciones cargadas y suma de los montos globales anunciados por caso, en USD "
            "nominales del año de cada resolución. Las cifras oficiales de la OCDE (en USD "
            "constantes 2024) están en 'informe_ocde'."
        ),
    }


# ── CASOS ─────────────────────────────────────────────────────────────────────

@app.get("/api/casos", tags=["Casos"])
def listar_casos(
    anio_desde: Optional[int] = None,
    anio_hasta: Optional[int] = None,
    pais: Optional[str] = None,
    presencia_ar: Optional[bool] = None,
    tipo: Optional[str] = None,
    q: Optional[str] = None,
    db: Session = Depends(get_db),
):
    query = db.query(Caso).join(Resolucion, isouter=True).join(Empresa, isouter=True)

    if anio_desde:
        query = query.filter(Caso.anio_resolucion >= anio_desde)
    if anio_hasta:
        query = query.filter(Caso.anio_resolucion <= anio_hasta)
    if pais:
        query = query.filter(Caso.paises.ilike(f"%{pais}%"))
    if tipo:
        query = query.filter(Caso.tipo_resolucion.ilike(f"%{tipo}%"))
    if q:
        query = query.filter(Caso.nombre_caso.ilike(f"%{q}%"))
    if presencia_ar is not None:
        query = query.filter(Empresa.presencia_argentina == presencia_ar)

    casos = query.distinct().all()

    return [_serializar_caso(c, db) for c in casos]


@app.get("/api/casos/{caso_id}", tags=["Casos"])
def detalle_caso(caso_id: int, db: Session = Depends(get_db)):
    caso = db.query(Caso).filter(Caso.id == caso_id).first()
    if not caso:
        raise HTTPException(status_code=404, detail="Caso no encontrado")
    return _serializar_caso(caso, db, detallado=True)


def _serializar_caso(caso: Caso, db: Session, detallado=False):
    empresa = db.query(Empresa).join(Resolucion).filter(Resolucion.caso_id == caso.id).first()
    data = {
        "id": caso.id,
        "nombre_caso": caso.nombre_caso,
        "anio_resolucion": caso.anio_resolucion,
        "fuente": caso.fuente,
        "monto_total_usd_millones": caso.monto_total_usd,
        "tipo_resolucion": caso.tipo_resolucion,
        "paises": caso.paises,
        "estado": caso.estado,
        "presencia_argentina": empresa.presencia_argentina if empresa else False,
        "filiales_ar": empresa.filiales_ar if empresa else "[]",
    }
    if detallado:
        resoluciones = db.query(Resolucion).filter(Resolucion.caso_id == caso.id).all()
        data["resoluciones"] = [
            {
                "autoridad": r.autoridad,
                "pais": r.pais,
                "tipo": r.tipo,
                "monto_usd_millones": r.monto_usd,
                "anio": r.anio,
                "url_fuente": r.url_fuente,
            }
            for r in resoluciones
        ]
    return data


# ── EMPRESAS ──────────────────────────────────────────────────────────────────

@app.get("/api/empresas", tags=["Empresas"])
def listar_empresas(
    presencia_ar: Optional[bool] = None,
    sector: Optional[str] = None,
    q: Optional[str] = None,
    db: Session = Depends(get_db),
):
    query = db.query(Empresa)
    if presencia_ar is not None:
        query = query.filter(Empresa.presencia_argentina == presencia_ar)
    if sector:
        query = query.filter(Empresa.sector.ilike(f"%{sector}%"))
    if q:
        query = query.filter(
            or_(
                Empresa.nombre_matriz.ilike(f"%{q}%"),
                Empresa.filiales_ar.ilike(f"%{q}%"),
            )
        )
    return [_serializar_empresa(e) for e in query.all()]


@app.get("/api/empresas/cuit/{cuit}", tags=["Empresas"])
def empresa_por_cuit(cuit: str, db: Session = Depends(get_db)):
    empresa = _buscar_empresa_por_cuit(db, cuit)
    if not empresa:
        raise HTTPException(status_code=404, detail="Empresa no encontrada para ese CUIT")
    return _serializar_empresa(empresa)


def _serializar_empresa(e: Empresa):
    return {
        "id": e.id,
        "nombre_matriz": e.nombre_matriz,
        "pais_sede": e.pais_sede,
        "sector": e.sector,
        "presencia_argentina": e.presencia_argentina,
        "filiales_ar": e.filiales_ar,
        "cuits_ar": e.cuits_ar,
    }


# ── PRESENCIA AR ──────────────────────────────────────────────────────────────

@app.get("/api/presencia-ar", tags=["Presencia Argentina"])
def presencia_argentina(db: Session = Depends(get_db)):
    empresas = db.query(Empresa).filter(Empresa.presencia_argentina == True).all()
    return [
        {
            "empresa": e.nombre_matriz,
            "sector": e.sector,
            "filiales_ar": e.filiales_ar,
            "cuits_ar": e.cuits_ar,
            "presencia": db.query(PresenciaAR).filter(PresenciaAR.empresa_id == e.id).first(),
        }
        for e in empresas
    ]


# ── CRUCE CON COMPR.AR ────────────────────────────────────────────────────────

@app.get("/api/cruce-compr", tags=["Cruces"])
def cruce_comprarg(
    cuit: str = Query(..., description="CUIT a verificar contra lista OCDE"),
    db: Session = Depends(get_db),
):
    """
    Dado un CUIT, verifica si pertenece a una empresa o filial sancionada por OCDE.
    Usar desde Contratos v1, v2 y Monitor Ejecutivo para inyectar el flag.
    """
    cuit_norm = _normalizar_cuit(cuit)
    if not cuit_norm:
        raise HTTPException(status_code=422, detail="CUIT inválido: se esperan 11 dígitos")

    empresa = _buscar_empresa_por_cuit(db, cuit_norm)
    if not empresa:
        return {"cuit": cuit_norm, "sancionada_ocde": False, "datos": None}

    casos = (
        db.query(Caso)
        .join(Resolucion)
        .filter(Resolucion.empresa_id == empresa.id)
        .all()
    )

    return {
        "cuit": cuit_norm,
        "sancionada_ocde": True,
        "empresa_matriz": empresa.nombre_matriz,
        "pais_sede": empresa.pais_sede,
        "casos": [
            {
                "nombre": c.nombre_caso,
                "anio": c.anio_resolucion,
                "monto_usd_millones": c.monto_total_usd,
                "tipo": c.tipo_resolucion,
                "paises": c.paises,
            }
            for c in casos
        ],
    }


# ── ALERTAS ───────────────────────────────────────────────────────────────────

@app.get("/api/alertas", tags=["Alertas"])
def listar_alertas(
    plataforma: Optional[str] = None,
    nivel: Optional[str] = None,
    activa: bool = True,
    db: Session = Depends(get_db),
):
    query = db.query(Alerta).filter(Alerta.activa == activa)
    if plataforma:
        query = query.filter(Alerta.plataforma.ilike(f"%{plataforma}%"))
    if nivel:
        query = query.filter(Alerta.nivel == nivel)

    return [
        {
            "id": a.id,
            "empresa": db.query(Empresa).filter(Empresa.id == a.empresa_id).first().nombre_matriz,
            "plataforma": a.plataforma,
            "tipo_alerta": a.tipo_alerta,
            "nivel": a.nivel,
            "descripcion": a.descripcion,
            "fecha_deteccion": a.fecha_deteccion.isoformat() if a.fecha_deteccion else None,
        }
        for a in query.all()
    ]


# ── HEALTH CHECK ──────────────────────────────────────────────────────────────

@app.get("/health", include_in_schema=False)
def health(db: Session = Depends(get_db)):
    return {
        "status": "ok",
        "casos": db.query(Caso).count(),
        "empresas": db.query(Empresa).count(),
        "base": "postgres" if DATABASE_URL.startswith("postgresql") else "sqlite (se borra en cada deploy)",
    }


# ── CRON MANUAL ───────────────────────────────────────────────────────────────

@app.post("/api/cron", tags=["Admin"])
def ejecutar_cron_manual(
    token: str = Query(..., description="REFRESH_TOKEN del .env"),
):
    """
    Dispara el ciclo diario manualmente sin esperar las 06:00.
    Requiere el REFRESH_TOKEN configurado en las variables de entorno.
    """
    # Sin REFRESH_TOKEN en Railway el endpoint queda deshabilitado (antes
    # aceptaba "dev", publicado en el manual de la página).
    _verificar_token(token)
    try:
        _run_cron()
        return {"status": "ok", "mensaje": "Ciclo diario ejecutado"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ── STATIC FILES (siempre al final — no interfiere con rutas /api) ────────────
# ── CRUCE BULK (para jefatura_gabinete y otros portales) ─────────────────────

@app.get("/api/cruce-cuits-bulk", tags=["Cruces"])
def cruce_cuits_bulk(
    cuits: str = Query(..., description="CUITs separados por coma"),
    db: Session = Depends(get_db),
):
    """Verifica lista de CUITs contra base MEACI (OCDE)."""
    lista = [n for n in (_normalizar_cuit(c) for c in cuits.split(",")) if n]
    alertas = {}
    for cuit in lista:
        empresa = _buscar_empresa_por_cuit(db, cuit)
        if empresa:
            alertas[cuit] = {
                "sancionada": True,
                "empresa": empresa.nombre_matriz,
                "pais": empresa.pais_sede,
            }
    return {"alertas": alertas, "total_alertas": len(alertas), "total_consultados": len(lista), "fuente": "MEACI-OCDE"}


@app.get("/api/novedades", tags=["Novedades"])
def listar_novedades(estado: Optional[str] = None, db: Session = Depends(get_db)):
    """Casos publicados por el DOJ y la SFO (desde 2025) que no están en la base del MEACI.
    Por defecto devuelve el acumulado completo (pendientes + cargadas + descartadas,
    cada una con su nota_analisis); pasar ?estado=pendiente para filtrar solo esas."""
    q = db.query(Novedad)
    if estado:
        q = q.filter(Novedad.estado == estado)
    return {
        "ultima_revision": ESTADO_NOVEDADES["ultima_revision"],
        "error": ESTADO_NOVEDADES["error"],
        "nota": "Detectadas automáticamente; se cargan como casos sólo después de verificarlas.",
        "novedades": [
            {"id": n.id, "fuente": n.fuente, "empresa": n.empresa, "titulo": n.titulo,
             "anio": n.anio, "url": n.url, "estado": n.estado,
             "nota_analisis": n.nota_analisis,
             "detectada": n.detectada.isoformat() if n.detectada else None}
            for n in q.order_by(Novedad.estado.asc(), Novedad.anio.desc(), Novedad.id.desc()).all()
        ],
    }


def _verificar_token(token: str):
    import hmac
    esperado = os.getenv("REFRESH_TOKEN", "")
    if not esperado or esperado == "dev":
        raise HTTPException(status_code=503, detail="Endpoint deshabilitado: configurá REFRESH_TOKEN")
    if not hmac.compare_digest(token or "", esperado):
        raise HTTPException(status_code=403, detail="Token inválido")


@app.post("/api/novedades/{novedad_id}", tags=["Novedades"])
def marcar_novedad(
    novedad_id: int,
    estado: str = Query(..., description="pendiente / cargado / descartado"),
    token: str = Query(..., description="REFRESH_TOKEN de Railway"),
    nota: Optional[str] = Query(None, description="Motivo/análisis breve (ej: por qué se descartó)"),
    db: Session = Depends(get_db),
):
    """Marca una novedad como revisada. Con Postgres el estado se conserva
    entre despliegues; con SQLite dentro del contenedor se pierde."""
    _verificar_token(token)
    if estado not in ("pendiente", "cargado", "descartado"):
        raise HTTPException(status_code=422, detail="estado debe ser pendiente, cargado o descartado")
    n = db.query(Novedad).filter(Novedad.id == novedad_id).first()
    if not n:
        raise HTTPException(status_code=404, detail="Novedad no encontrada")
    n.estado = estado
    if nota is not None:
        n.nota_analisis = nota
    db.commit()
    return {"id": n.id, "empresa": n.empresa, "estado": n.estado, "nota_analisis": n.nota_analisis}


@app.get("/api/meaci-stats", tags=["Cruces"])
def meaci_stats(db: Session = Depends(get_db)):
    return {
        "total_empresas_sancionadas": db.query(Empresa).count(),
        "con_presencia_argentina": db.query(Empresa).filter(Empresa.presencia_argentina == True).count(),
        "fuente": "MEACI-OCDE",
    }


# ── RED CASO ↔ JURISDICCIÓN (grafo de información) ────────────────────────────

PAISES_EN = {
    "Estados Unidos": "United States", "Brasil": "Brazil", "Suiza": "Switzerland",
    "Reino Unido": "United Kingdom", "Francia": "France", "Países Bajos": "Netherlands",
    "Sudáfrica": "South Africa", "Alemania": "Germany", "Singapur": "Singapore",
    "Hong Kong (China)": "Hong Kong (China)", "Malasia": "Malaysia", "Israel": "Israel",
}


def _paises_caso(caso: Caso) -> list:
    return [p.strip() for p in (caso.paises or "").split("·") if p.strip()]


@app.get("/api/red-casos", tags=["Casos"])
def red_casos(db: Session = Depends(get_db)):
    """Red de casos y jurisdicciones (frontend/red_casos.html).

    Nodos: cada caso (con su empresa) y cada país que intervino. Aristas:
    "cargada" si la base tiene la resolución de ese país (autoridades, tipos y
    monto); "ocde" si la OCDE registra a ese país en el caso pero la resolución
    todavía no está cargada en el MEACI."""
    nodos, aristas, por_pais = [], [], {}
    for caso in db.query(Caso).order_by(Caso.id).all():
        res = db.query(Resolucion).filter(Resolucion.caso_id == caso.id).all()
        empresa = db.get(Empresa, res[0].empresa_id) if res else None
        cid = f"c{caso.id}"
        paises = _paises_caso(caso)
        for r in res:  # un país con resolución cargada que no figure en la lista igual cuenta
            if r.pais and r.pais not in paises:
                paises.append(r.pais)
        nodos.append({
            "id": cid, "tipo": "caso", "label": caso.nombre_caso, "anio": caso.anio_resolucion,
            "monto_usd_millones": caso.monto_total_usd, "tipo_resolucion": caso.tipo_resolucion,
            "sector": empresa.sector if empresa else None, "pais_sede": empresa.pais_sede if empresa else None,
            "presencia_argentina": bool(empresa and empresa.presencia_argentina),
            "filiales_ar": _json.loads(empresa.filiales_ar or "[]") if empresa else [],
            "jurisdicciones": len(paises),
        })
        for pais in paises:
            propias = [r for r in res if r.pais == pais]
            p = por_pais.setdefault(pais, {"casos": 0, "cargadas": 0, "monto": 0.0, "autoridades": set()})
            p["casos"] += 1
            arista = {"from": cid, "to": f"p:{pais}", "tipo": "cargada" if propias else "ocde"}
            if propias:
                monto = sum(r.monto_usd or 0 for r in propias)
                autoridades = sorted({r.autoridad for r in propias if r.autoridad})
                p["cargadas"] += len(propias)
                p["monto"] += monto
                p["autoridades"].update(autoridades)
                arista.update({"resoluciones": len(propias), "autoridades": autoridades,
                               "tipos": sorted({r.tipo for r in propias if r.tipo}),
                               "monto_usd_millones": round(monto, 1)})
            aristas.append(arista)
    for pais, p in sorted(por_pais.items(), key=lambda x: -x[1]["casos"]):
        nodos.append({"id": f"p:{pais}", "tipo": "pais", "label": pais, "label_en": PAISES_EN.get(pais, pais),
                      "casos": p["casos"], "resoluciones_cargadas": p["cargadas"],
                      "monto_usd_millones": round(p["monto"], 1), "autoridades": sorted(p["autoridades"])})
    casos = [n for n in nodos if n["tipo"] == "caso"]
    return {
        "nodos": nodos, "aristas": aristas,
        "resumen": {
            "casos": len(casos), "jurisdicciones": len(por_pais),
            "con_presencia_argentina": sum(n["presencia_argentina"] for n in casos),
            "aristas_cargadas": sum(a["tipo"] == "cargada" for a in aristas),
            "aristas_ocde": sum(a["tipo"] == "ocde" for a in aristas),
            "fuente": "OCDE (2026), Sanctioning foreign bribery through multijurisdictional resolutions; resoluciones del DOJ, SEC, SFO, PNF y otras autoridades",
        },
    }


@app.get("/api/frescura", tags=["Resumen"])
def get_frescura(db: Session = Depends(get_db)):
    """Ficha de frescura (formato común del ecosistema, ver frescura.py): de
    dónde sale cada dato, qué período cubre, cuándo se cargó y si está atrasado."""
    from frescura import evaluar

    pendientes = db.query(Novedad).filter(Novedad.estado == "pendiente").order_by(Novedad.detectada).all()
    mas_vieja = pendientes[0].detectada if pendientes else None
    novedades = {
        "id": "novedades", "dato": "Novedades del DOJ y la SFO", "fuente": "DOJ (FCPA) · SFO (gov.uk)",
        "periodo": f"{len(pendientes)} sin revisar" if pendientes else "ninguna sin revisar",
        "ultima_carga": ESTADO_NOVEDADES["ultima_revision"], "frecuencia": "diaria",
        "max_dias_carga": 3, "nota": ESTADO_NOVEDADES["error"],
    }
    if mas_vieja:  # el reloj de contenido corre desde la novedad sin revisar más antigua
        novedades.update(periodo_fin=mas_vieja, max_dias_periodo=30,
                         texto_estado="Hay novedades sin revisar",
                         nota=novedades["nota"] or "Se cargan a mano después de verificar que sean casos multijurisdiccionales.")
    items = [
        {"id": "casos", "dato": "Casos y resoluciones", "fuente": "OCDE (2026) · resoluciones de cada autoridad",
         "fuente_url": INFORME_OCDE["url"], "periodo": INFORME_OCDE["periodo"], "periodo_fin": "2026-03-31",
         "ultima_carga": None, "frecuencia": "carga manual", "max_dias_periodo": 545,
         "nota": f"Cargadas {db.query(Resolucion).count()} de las {INFORME_OCDE['resoluciones']} resoluciones del informe."},
        {"id": "presencia", "dato": "Presencia en Argentina (filiales y CUIT)", "fuente": "Relevamiento propio sobre fuentes públicas",
         "periodo": "sin fecha de corte", "ultima_carga": None, "frecuencia": "carga manual",
         "nota": "No tiene un plazo de actualización definido."},
        novedades,
    ]
    return evaluar("meaci", items)


@app.get("/red", include_in_schema=False)
async def pagina_red():
    return FileResponse(str(frontend_path / "red_casos.html"))


if frontend_path.exists():
    app.mount("/static", StaticFiles(directory=str(frontend_path)), name="static")
