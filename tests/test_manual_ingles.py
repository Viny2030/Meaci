"""El manual está completo en inglés y dice las mismas cifras que en español."""
import re
from pathlib import Path

HTML = (Path(__file__).parent.parent / "frontend" / "index.html").read_text(encoding="utf-8")


def bloque(idioma):
    manual = HTML[HTML.index('id="page-manual"'):HTML.index("<!-- AUTOR Y DONACIONES -->")]
    ini = manual.index(f'<div id="manual-{idioma}"')
    fin = manual.find(f"<!-- /manual-{idioma} -->")
    return manual[ini:fin]


def tarjetas(idioma):
    partes = bloque(idioma).split('<div class="man-num">')[1:]
    return [p.split('<div id="red-casos')[0] for p in partes]


def cifras(texto):
    texto = re.sub(r"<[^>]+>", " ", texto)
    texto = re.sub(r"(?<=\d)[.,](?=\d{3}\b)", "", texto)   # 33.700 y 33,700 son lo mismo
    return sorted(int(n) for n in re.findall(r"\d+", texto))


def test_mismas_tarjetas_pasos_y_cifras():
    es, en = tarjetas("es"), tarjetas("en")
    assert len(es) == len(en) == 8
    for i, (a, b) in enumerate(zip(es, en), 1):
        assert a.count("<li>") == b.count("<li>"), f"tarjeta {i}: pasos"
        assert cifras(a) == cifras(b), f"tarjeta {i}: cifras"


def test_las_secciones_de_grafos_estan_cada_una_en_su_idioma():
    for seccion in ("red-casos", "funcionamiento", "relaciones"):
        assert f'id="{seccion}"' in bloque("es")
        assert f'id="{seccion}-en"' in bloque("en")


def test_hay_boton_de_idioma_y_los_enlaces_en_ingles_lo_activan():
    assert "idiomaManual('en')" in HTML and "idiomaManual('es')" in HTML
    assert "closest('#manual-en')" in HTML
