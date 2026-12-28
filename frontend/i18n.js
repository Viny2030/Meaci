// Idioma de la interfaz (ES/EN). El HTML se escribe en español y acá se traduce lo que
// se muestra: textos fijos (T) y textos armados con datos (R). Nombres de organismos,
// programas, proveedores y demás datos no están en el diccionario y quedan como vienen.
// Un texto nuevo en español queda sin traducir hasta agregarlo al diccionario.
(() => {
  const CFG = {"excluir": "#manual-es,#manual-en", "manual": "idiomaManual", "donde": "nav", "enlaces": ["/red"]};
  const T = {
   "La fuente no publicó datos nuevos": "The source has not published new data",
   "Reporte diario de licitaciones y contratos": "Daily report of tenders and contracts",
   "Reporte diario de contrataciones": "Daily procurement report",
   "Adjudicaciones COMPR.AR 2016-2026": "COMPR.AR awards 2016-2026",
   "Boletín Oficial · COMPR.AR · TGN": "Official Gazette · COMPR.AR · TGN",
   "días hábiles": "business days",
   "cruce manual (la fuente publica por períodos)": "manual cross-check (the source publishes by period)",
   "Contratos de JGM, SGP y Presidencia": "Contracts of the Chief of Cabinet Office, General Secretariat and Presidency",
   "Nómina de autoridades": "List of officials",
   "Mapa del Estado (carga manual)": "State organisation map (manual load)",
   "manual, mensual": "manual, monthly",
   "Coincidencias entre nómina y proveedores": "Matches between officials and suppliers",
   "Cálculo propio (contratos y nómina)": "Own calculation (contracts and officials)",
   "Presupuesto de la JGM 2026": "Chief of Cabinet Office budget 2026",
   "Informes de auditoría interna de la SIGEN": "SIGEN internal audit reports",
   "SIGEN (Archivo Web)": "SIGEN (web archive)",
   "semanal (puede requerir carga manual)": "weekly (may require manual load)",
   "Índice de riesgo (IRI) por organismo": "Risk index (IRI) by agency",
   "Justicia · Legislativo · Senadores · COMPR.AR": "Judiciary · Chamber of Deputies · Senate · COMPR.AR",
   "Riesgo de contratación y grafo de proveedores": "Procurement risk and supplier graph",
   "OCDE (2026) · resoluciones de cada autoridad": "OECD (2026) · resolutions from each authority",
   "Presencia en Argentina (filiales y CUIT)": "Presence in Argentina (subsidiaries and CUIT)",
   "Relevamiento propio sobre fuentes públicas": "Own survey of public sources",
   "sin fecha de corte": "no cut-off date",
   "No tiene un plazo de actualización definido.": "It has no defined update deadline.",
   "Novedades del DOJ y la SFO": "DOJ and SFO news",
   "Presupuesto y cifras verificadas": "Budget and verified figures",
   "Inflación usada para deflactar": "Inflation used for deflating",
   "INDEC vía BCRA": "INDEC via BCRA",
   "Índices macroeconómicos": "Macroeconomic indices",
   "Decisiones Administrativas": "Administrative Decisions",
   "Boletín Oficial": "Official Gazette",
   "Solo se publican cuando hay una nueva: no tienen plazo.": "They are only published when there is a new one: no deadline.",
   "Indicadores sociales": "Social indicators",
   "DEIS (Salud) · SNIC (Seguridad)": "DEIS (Health) · SNIC (Security)",
   "Anuario 2024 (DEIS) / Informe 2024 (SNIC)": "2024 Yearbook (DEIS) / 2024 Report (SNIC)",
   "quincenal": "fortnightly",
   "Declaraciones juradas": "Asset declarations",
   "Oficina Anticorrupción (datos.jus.gob.ar)": "Anti-Corruption Office (datos.jus.gob.ar)",
   "la fuente publica por ejercicio": "the source publishes by fiscal year",
   "Constancias de inscripción": "Tax registration records",
   "Magistrados, vacantes y renuncias": "Judges, vacancies and resignations",
   "Otros datasets de Justicia": "Other justice datasets",
   "Corte Suprema: composición, anuarios y presupuesto": "Supreme Court: composition, yearbooks and budget",
   "CSJN (carga manual)": "CSJN (manual load)",
   "manual, con aviso semanal de cambios": "manual, with a weekly change alert",
   "Proyectos presentados (PDA)": "Bills introduced (PDA)",
   "Presupuesto Abierto": "Open Budget",
   "Presupuesto Abierto (MECON)": "Open Budget (MECON)",
   "Autonomía presupuestaria (IAP)": "Budget autonomy (IAP)",
   "HCDN Transparencia · Directorio Legislativo · Reglamento HCDN": "HCDN Transparency · Directorio Legislativo · HCDN Rules of Procedure",
   "anual (carga manual)": "annual (manual load)",
   "Comisiones": "Committees",
   "semanal": "weekly",
   "mensual": "monthly",
   "Cargando…": "Loading…",
   "Cargando...": "Loading...",
   "Cargando datos...": "Loading data...",
   "Cargando datos…": "Loading data…",
   "Sin datos": "No data",
   "Sin datos.": "No data.",
   "Detalle": "Detail",
   "Estado": "Status",
   "Organismo": "Agency",
   "Organismos": "Agencies",
   "Proveedor": "Supplier",
   "Proveedores": "Suppliers",
   "Fuente": "Source",
   "Monto": "Amount",
   "Todos": "All",
   "Tipo": "Type",
   "Riesgo": "Risk",
   "Nombre": "Name",
   "Apellido": "Last name",
   "Archivo": "File",
   "Cómo funciona este sitio": "How this site works",
   "Relación con los otros sitios del ecosistema": "How this site connects to the rest of the ecosystem",
   "Argentina · Pesos (ARS)": "Argentina · Pesos (ARS)",
   "Caja de Ahorro": "Savings account",
   "Titular": "Holder",
   "Argentina · Dólares (USD)": "Argentina · US dollars (USD)",
   "Caja de Ahorro Dólares": "US dollar savings account",
   "Caja Ahorro Dólares": "US dollar savings account",
   "Caja de Ahorro en Dólares": "US dollar savings account",
   "Caja de Ahorro · Pesos": "Savings account · Pesos",
   "Caja de Ahorro · Dólares": "Savings account · US dollars",
   "Desde el Exterior (USD Wire)": "From abroad (USD wire)",
   "Banco": "Bank",
   "Beneficiario": "Beneficiary",
   "Dirección": "Address",
   "Cuenta USD": "USD account",
   "Número de cuenta": "Account number",
   "Número": "Number",
   "Investigador en economía política y fenómenos de corrupción. Doctor en Ciencias Económicas. Autor de la teoría de": "Researcher in political economy and corruption phenomena. PhD in Economics. Author of the theory of",
   "Investigador en economía política y fenómenos de corrupción. Autor de la teoría de": "Researcher in political economy and corruption phenomena. Author of the theory of",
   "Transferencia Regresiva de Ingresos": "Regressive Income Transfer",
   "y desarrollador del algoritmo aplicado al análisis de contrataciones públicas.": "and developer of the algorithm applied to the analysis of public procurement.",
   "Publicaciones en": "Published in",
   "(Emerald Publishing). Asesor en transparencia y auditoría algorítmica del gasto público.": "(Emerald Publishing). Adviser on transparency and algorithmic auditing of public spending.",
   "(Emerald Publishing) · Asesor en transparencia y auditoría algorítmica del gasto público.": "(Emerald Publishing) · Adviser on transparency and algorithmic auditing of public spending.",
   "📅 De dónde salen estos datos y cuándo se actualizaron": "📅 Where this data comes from and when it was updated",
   "todo al día": "all up to date",
   "Al día": "Up to date",
   "Atrasado": "Behind",
   "Dato": "Data",
   "Período que cubre": "Period covered",
   "Última carga": "Last load",
   "diaria": "daily",
   "manual": "manual",
   "Que el sitio se haya actualizado hoy no significa que el dato sea de hoy: la columna “Período que cubre” dice a qué fecha corresponde.": "A site updated today does not mean the data is from today: the “Period covered” column shows the date it refers to.",
   "📊 Dashboard": "📊 Dashboard",
   "📖 Manual": "📖 Manual",
   "📘 Manual": "📘 Manual",
   "· Monitor internacional": "· International monitor",
   "Casos MJR": "MJR cases",
   "Empresas": "Companies",
   "Presencia AR": "Presence in Argentina",
   "Cruce CUIT": "Tax ID check",
   "Alertas": "Alerts",
   "Novedades": "News",
   "Red de casos": "Case network",
   "Legislación": "Legislation",
   "Mapa principal": "Main map",
   "Casos MJR documentados": "Documented MJR cases",
   "2008 – 2026 · Fuente OCDE": "2008 – 2026 · OECD source",
   "Resoluciones cargadas": "Resolutions loaded",
   "de 114 según la OCDE": "of 114 according to the OECD",
   "Con presencia en Argentina": "With a presence in Argentina",
   "filiales · contratos · operaciones": "subsidiaries · contracts · operations",
   "Sanciones anunciadas (USD nominales)": "Announced sanctions (nominal USD)",
   "OCDE: más de USD 33,7B (USD 2024)": "OECD: over USD 33.7B (2024 USD)",
   "Herramienta experimental y académica. Datos de fuentes públicas oficiales. Los resultados son indicadores algorítmicos — no implican juicio de valor ni acusación. Ph.D. V. H. Monteverde ·": "Experimental academic tool. Data from official public sources. Results are algorithmic indicators — they imply no value judgment or accusation. Ph.D. V. H. Monteverde ·",
   "⚖️ Marco Legal y Transparencia": "⚖️ Legal framework and transparency",
   "Los datos publicados en este monitor provienen exclusivamente de fuentes oficiales del Estado argentino y organismos internacionales de acceso público. Su reutilización está amparada por la": "The data published in this monitor come exclusively from official Argentine State sources and publicly accessible international organisations. Their reuse is covered by",
   "Ley 27.275 de Acceso a la Información Pública": "Law 27.275 on Access to Public Information",
   "y el": "and the",
   "Decreto 1172/2003": "Decree 1172/2003",
   "Los CUIT de personas jurídicas son datos fiscales públicos no alcanzados por la": "Tax IDs (CUIT) of legal entities are public tax data not covered by",
   "Ley 25.326 de Protección de Datos Personales": "Law 25.326 on Personal Data Protection",
   ", que protege exclusivamente datos de personas físicas. Las empresas que participan en contrataciones públicas están sujetas a máxima publicidad conforme a la doctrina de la": ", which protects only data of natural persons. Companies taking part in public procurement are subject to maximum publicity under the doctrine of the",
   "AAIP": "AAIP (Access to Information Agency)",
   "Las sanciones internacionales exhibidas corresponden a resoluciones firmes de organismos judiciales o regulatorios extranjeros de acceso público (": "The international sanctions shown correspond to final resolutions of foreign judicial or regulatory bodies that are publicly accessible (",
   "DOJ · SFO · PNF · OCDE · Banco Mundial": "DOJ · SFO · PNF · OECD · World Bank",
   "). Su cruce con el registro COMPR.AR tiene exclusivamente fines de análisis de riesgo académico y no implica imputación de responsabilidad en jurisdicción argentina.": "). Matching them against the COMPR.AR register is solely for academic risk analysis and implies no attribution of liability under Argentine jurisdiction.",
   "Los indicadores y alertas son el resultado de": "Indicators and alerts are the result of",
   "análisis algorítmico sobre datos oficiales": "algorithmic analysis of official data",
   "y no constituyen imputaciones, acusaciones ni determinaciones de responsabilidad penal, civil o administrativa. No reemplazan los mecanismos formales de control del Estado (AGN · SIGEN · Ministerio Público Fiscal). Para consultas:": "and do not constitute charges, accusations or findings of criminal, civil or administrative liability. They do not replace the State's formal control mechanisms (AGN · SIGEN · Public Prosecutor's Office). Enquiries:",
   "31 casos": "31 cases",
   "Todos los países": "All countries",
   "Estados Unidos": "United States",
   "Reino Unido": "United Kingdom",
   "Francia": "France",
   "Brasil": "Brazil",
   "Suiza": "Switzerland",
   "Sudáfrica": "South Africa",
   "Con presencia AR": "With presence in AR",
   "Sin presencia AR": "No presence in AR",
   "Todos los mecanismos": "All mechanisms",
   "Empresa": "Company",
   "Año": "Year",
   "Mecanismo": "Mechanism",
   "Países": "Countries",
   "Sanción total": "Total sanction",
   "Filial AR": "AR subsidiary",
   "Alerta AR": "AR alert",
   "Empresas sancionadas": "Sanctioned companies",
   "cargando...": "loading...",
   "Todas": "All",
   "Sin presencia en Argentina": "No presence in Argentina",
   "Presencia confirmada en Argentina": "Confirmed presence in Argentina",
   "Nota metodológica: presencia verificada por el CUIT de la filial (Boletín Oficial o cuitonline), COMPR.AR (contrato activo) o datos públicos. El cruce por CUIT es el método principal — la tabla de correspondencia CUIT_AR → entidad OCDE se actualiza manualmente.": "Method note: presence verified by the subsidiary's tax ID (Official Gazette or cuitonline), COMPR.AR (active contract) or public data. Tax ID matching is the main method — the CUIT_AR → OECD entity correspondence table is updated manually.",
   "Empresa OCDE": "OECD company",
   "Filial / Razón social AR": "AR subsidiary / legal name",
   "CUIT conocido": "Known tax ID",
   "Sector": "Sector",
   "Alerta": "Alert",
   "Verificar CUIT contra lista OCDE": "Check a tax ID against the OECD list",
   "Ingresá un CUIT de proveedor del Estado para verificar si pertenece a una empresa sancionada en casos internacionales de corrupción. Este es el endpoint que consumen los otros monitores.": "Enter the tax ID of a State supplier to check whether it belongs to a company sanctioned in international corruption cases. This is the endpoint the other monitors consume.",
   "Verificar": "Check",
   "Ejemplos: 33-71657893-9 (Siemens) · 30-68516370-1 (SAP) · 30-50394816-4 (ABB)": "Examples: 33-71657893-9 (Siemens) · 30-68516370-1 (SAP) · 30-50394816-4 (ABB)",
   "Integración con otras plataformas": "Integration with other platforms",
   "Endpoint para Contratos v1 y v2": "Endpoint for Contracts v1 and v2",
   "Retorna": "Returns",
   "sancionada_ocde: true/false": "sancionada_ocde: true/false",
   "+ datos del caso. Se agrega como columna nueva en la tabla de proveedores.": "+ case data. It is added as a new column in the supplier table.",
   "Endpoint para Monitor IRI": "Endpoint for the IRI Monitor",
   "Lista de alertas activas filtradas por plataforma. El IRI las usa para calcular la nueva dimensión R_Internacional.": "List of active alerts filtered by platform. The IRI uses them to compute the new R_Internacional dimension.",
   "Alertas activas en plataformas existentes": "Active alerts on existing platforms",
   "Todos los niveles": "All levels",
   "Alta": "High",
   "Media": "Medium",
   "Baja": "Low",
   "Todas las plataformas": "All platforms",
   "Contratos v2": "Contracts v2",
   "Contratos v1": "Contracts v1",
   "Monitor Ejecutivo": "Executive Monitor",
   "Monitor IRI": "IRI Monitor",
   "Cargando alertas...": "Loading alerts...",
   "Novedades por revisar": "News to review",
   "Resoluciones corporativas publicadas desde 2025 por el DOJ (EE. UU.) y la SFO (Reino Unido). Se detectan solas todos los días; no se cargan como casos hasta verificar que sean resoluciones multijurisdiccionales. Listado acumulativo: incluye pendientes, cargadas y descartadas (con el motivo del análisis).": "Corporate resolutions published since 2025 by the DOJ (USA) and the SFO (United Kingdom). They are detected automatically every day; they are not loaded as cases until verified as multijurisdictional resolutions. Cumulative list: includes pending, loaded and discarded items (with the reason from the analysis).",
   "Cargando novedades...": "Loading news...",
   "Marco legal internacional antibribery": "International anti-bribery legal framework",
   "Mecanismos de resolución no judicial (NTR) usados en los 31 casos OCDE": "Non-trial resolution (NTR) mechanisms used in the 31 OECD cases",
   "USA · UK · Francia · NL": "USA · UK · France · NL",
   "USA · Singapur": "USA · Singapore",
   "Alemania": "Germany",
   "USA · UK · Suiza": "USA · UK · Switzerland",
   "Instrumentos internacionales y legislación nacional": "International instruments and national legislation",
   "Convención OCDE Anti-Soborno": "OECD Anti-Bribery Convention",
   "Internacional · 46 partes": "International · 46 parties",
   "Primer instrumento internacional vinculante que penaliza el soborno de funcionarios públicos extranjeros en transacciones comerciales internacionales. Base legal de los 31 casos MJR analizados en este monitor.": "The first binding international instrument criminalising the bribery of foreign public officials in international business transactions. Legal basis of the 31 MJR cases analysed in this monitor.",
   "Art. 1 — Obliga a criminalizar el soborno activo de funcionarios públicos extranjeros": "Art. 1 — Requires criminalising active bribery of foreign public officials",
   "Art. 3 — Sanciones efectivas, proporcionales y disuasivas incluyendo confiscación": "Art. 3 — Effective, proportionate and dissuasive sanctions including confiscation",
   "Art. 4.3 — Consulta entre jurisdicciones para determinar la más apropiada": "Art. 4.3 — Consultation between jurisdictions to determine the most appropriate one",
   "Art. 9 — Asistencia legal mutua (MLA) entre las partes": "Art. 9 — Mutual legal assistance (MLA) between the parties",
   "Recomendación 2021 — Introduce las resoluciones multijurisdiccionales (MJR)": "2021 Recommendation — Introduces multijurisdictional resolutions (MJR)",
   "Texto oficial →": "Official text →",
   "USA · 1977 · enmendada 1998": "USA · 1977 · amended 1998",
   "Criminal + Civil · extraterritorial": "Criminal + Civil · extraterritorial",
   "Ley federal estadounidense que prohíbe a personas y entidades corromper a funcionarios públicos extranjeros. Aplicación extraterritorial amplia: abarca cualquier empresa que use el sistema financiero o postal de EE.UU.": "US federal law prohibiting persons and entities from bribing foreign public officials. Broad extraterritorial reach: covers any company using the US financial or postal system.",
   "15 U.S.C. §§ 78dd-1, -2, -3 — Prohibiciones anti-soborno": "15 U.S.C. §§ 78dd-1, -2, -3 — Anti-bribery prohibitions",
   "15 U.S.C. § 78m — Books & Records (registros contables)": "15 U.S.C. § 78m — Books & Records",
   "DOJ aplica la norma anti-soborno · SEC aplica books & records": "DOJ enforces the anti-bribery provisions · SEC enforces books & records",
   "USSG Chapter 8 — Guías de sentencia para personas jurídicas": "USSG Chapter 8 — Sentencing guidelines for organisations",
   "Voluntary self-disclosure reduce penas hasta 50%": "Voluntary self-disclosure reduces penalties by up to 50%",
   "DPA y NPA como mecanismos principales de resolución": "DPA and NPA as the main resolution mechanisms",
   "Reino Unido · en vigor desde 2011": "United Kingdom · in force since 2011",
   "Criminal · amplia jurisdicción": "Criminal · broad jurisdiction",
   "Considerada la legislación anticorrupción más estricta del mundo. Crea el delito de \"failure to prevent bribery\" (Sección 7) — responsabilidad empresarial sin necesidad de probar intención directiva.": "Considered the strictest anti-corruption law in the world. Creates the offence of \"failure to prevent bribery\" (Section 7) — corporate liability without proving management intent.",
   "Sección 1 — Soborno activo (ofrecer/prometer/dar ventaja)": "Section 1 — Active bribery (offering/promising/giving an advantage)",
   "Sección 2 — Soborno pasivo (solicitar/recibir ventaja)": "Section 2 — Passive bribery (requesting/receiving an advantage)",
   "Sección 6 — Soborno de funcionario público extranjero": "Section 6 — Bribery of a foreign public official",
   "Sección 7 — Falla corporativa en prevenir el soborno (strict liability)": "Section 7 — Corporate failure to prevent bribery (strict liability)",
   "Schedule 17, Crime and Courts Act 2013 — Autoriza los DPA": "Schedule 17, Crime and Courts Act 2013 — Authorises DPAs",
   "SFO Cooperation Guidance — descuentos por cooperación hasta 50%": "SFO Cooperation Guidance — cooperation discounts of up to 50%",
   "Loi Sapin II (Ley 2016-1691)": "Loi Sapin II (Law 2016-1691)",
   "Francia · diciembre 2016": "France · December 2016",
   "Introduce el CJIP (Convention Judiciaire d'Intérêt Public) — análogo francés al DPA anglosajón. Crea la AFA (Agence Française Anticorruption) como supervisor de compliance.": "Introduces the CJIP (Convention Judiciaire d'Intérêt Public) — the French counterpart of the Anglo-Saxon DPA. Creates the AFA (French Anti-Corruption Agency) as compliance supervisor.",
   "Art. 41-1-2 CPP — Regula el CJIP: suspende proceso penal ante pago de amende": "Art. 41-1-2 CPP — Governs the CJIP: suspends criminal proceedings upon payment of a fine",
   "Obliga a empresas +500 empleados a tener programas anticorrupción": "Requires companies with 500+ employees to have anti-corruption programmes",
   "AFA — audita y supervisa programas de compliance por 3 años post-CJIP": "AFA — audits and supervises compliance programmes for 3 years after a CJIP",
   "Principio \"foi du palais\" — confidencialidad de negociaciones pre-CJIP": "\"Foi du palais\" principle — confidentiality of pre-CJIP negotiations",
   "Validación judicial obligatoria en audiencia pública": "Mandatory judicial approval in a public hearing",
   "Descuentos hasta 50% por cooperación \"exemplaire\"": "Discounts of up to 50% for \"exemplary\" cooperation",
   "Lei Anticorrupção — Lei 12.846/2013": "Anti-Corruption Law — Law 12.846/2013",
   "Brasil · \"Lei da Empresa Limpa\"": "Brazil · \"Clean Company Act\"",
   "Administrativa · responsabilidad objetiva": "Administrative · strict liability",
   "Primera ley brasileña de responsabilidad corporativa por actos de corrupción. Responsabilidad objetiva — no requiere probar culpa de la empresa. Base legal para los 17 Leniency Agreements concluidos con USA.": "The first Brazilian law on corporate liability for acts of corruption. Strict liability — no need to prove company fault. Legal basis for the 17 Leniency Agreements concluded with the USA.",
   "Art. 1 — Responsabilidad objetiva de personas jurídicas": "Art. 1 — Strict liability of legal entities",
   "Art. 16 — Acuerdo de Leniência: reduce multas, preserva contratos públicos": "Art. 16 — Leniency Agreement: reduces fines, preserves public contracts",
   "Decreto 11.129/2022 — Formaliza requisitos operativos del acuerdo": "Decree 11.129/2022 — Formalises the operating requirements of the agreement",
   "CGU — Controladoria-Geral da União: negocia y firma los acuerdos": "CGU — Office of the Comptroller General: negotiates and signs the agreements",
   "AGU — Advocacia-Geral da União: co-firma el acuerdo": "AGU — Attorney General of the Union: co-signs the agreement",
   "Multas: 0.1% a 20% del facturado; confiscación total de la ganancia ilícita": "Fines: 0.1% to 20% of turnover; full confiscation of the illicit gain",
   "UNCAC — Convención ONU contra la Corrupción": "UNCAC — UN Convention against Corruption",
   "Naciones Unidas · 2003 · 189 estados parte": "United Nations · 2003 · 189 states parties",
   "Internacional · amplio alcance": "International · broad scope",
   "Único instrumento anticorrupción global jurídicamente vinculante. Cubre prevención, criminalización, cooperación internacional y recuperación de activos. Argentina la ratificó en 2006 (Ley 26.097).": "The only legally binding global anti-corruption instrument. Covers prevention, criminalisation, international cooperation and asset recovery. Argentina ratified it in 2006 (Law 26.097).",
   "Cap. II — Medidas preventivas: integridad pública, sector privado": "Ch. II — Preventive measures: public integrity, private sector",
   "Cap. III — Penalización: soborno, malversación, lavado de activos": "Ch. III — Criminalisation: bribery, embezzlement, money laundering",
   "Cap. IV — Cooperación internacional y asistencia legal mutua": "Ch. IV — International cooperation and mutual legal assistance",
   "Cap. V — Recuperación de activos: mecanismo innovador de repatriación": "Ch. V — Asset recovery: an innovative repatriation mechanism",
   "Art. 26 — Responsabilidad de personas jurídicas": "Art. 26 — Liability of legal persons",
   "Art. 46 — Asistencia judicial recíproca entre estados": "Art. 46 — Mutual legal assistance between states",
   "Suiza · Código Penal Federal": "Switzerland · Federal Criminal Code",
   "Criminal · responsabilidad corporativa": "Criminal · corporate liability",
   "Suiza participa en 7 de los 31 casos MJR analizados. El Art. 102 establece responsabilidad corporativa por falla organizacional; el 322septies criminaliza el soborno a funcionarios extranjeros.": "Switzerland takes part in 7 of the 31 MJR cases analysed. Art. 102 establishes corporate liability for organisational failure; 322septies criminalises the bribery of foreign officials.",
   "Art. 102 SCC — Responsabilidad corporativa por fallos de supervisión interna": "Art. 102 SCC — Corporate liability for internal supervision failures",
   "Art. 322septies SCC — Soborno activo y pasivo de funcionarios extranjeros": "Art. 322septies SCC — Active and passive bribery of foreign officials",
   "Art. 102 párr. 2 — Multa máxima CHF 5 millones para personas jurídicas": "Art. 102 para. 2 — Maximum fine of CHF 5 million for legal persons",
   "Summary Penalty Order (SPO) — emitido por la OAG, equivale a condena": "Summary Penalty Order (SPO) — issued by the OAG, equivalent to a conviction",
   "Confiscación sin límite bajo Art. 70-72 SCC (supera ampliamente la multa)": "Unlimited confiscation under Arts. 70-72 SCC (far exceeds the fine)",
   "Sin mecanismo DPA/NPA: resoluciones siempre consecutivas a la de USA": "No DPA/NPA mechanism: resolutions always follow the US one",
   "Países Bajos · Wetboek van Strafrecht": "Netherlands · Wetboek van Strafrecht",
   "Transaccional · sin condena": "Settlement · no conviction",
   "El Art. 74 permite al fiscal evitar el proceso penal mediante un acuerdo transaccional con condiciones (pago, compliance, cooperación). Funcionalmente similar a un DPA pero sin supervisión judicial directa.": "Art. 74 lets the prosecutor avoid criminal proceedings through a conditional settlement (payment, compliance, cooperation). Functionally similar to a DPA but without direct judicial oversight.",
   "Art. 74 WvSr — Transactie: acuerdo consensual fiscal-empresa sin ir a juicio": "Art. 74 WvSr — Transactie: consensual prosecutor-company agreement without trial",
   "Openbaar Ministerie (OM) — único interlocutor, sin aprobación de juez": "Openbaar Ministerie (OM) — the only counterpart, no judge approval",
   "Casos VimpelCom (USD 795M), Telia (USD 965M), SBM Offshore": "VimpelCom (USD 795M), Telia (USD 965M) and SBM Offshore cases",
   "Telia case: Sweden sin NTR → Países Bajos cobró los USD 208.5M de Suecia": "Telia case: Sweden without NTR → the Netherlands collected Sweden's USD 208.5M",
   "Art. 51 WvSr — Responsabilidad corporativa: empresa puede ser procesada": "Art. 51 WvSr — Corporate liability: a company can be prosecuted",
   "Singapur · Cap. 241": "Singapore · Cap. 241",
   "Base legal del sistema anticorrupción de Singapur. El CPIB (Corrupt Practices Investigation Bureau) y la AGC emiten \"Conditional Warnings\" — funcionalmente equivalentes a un NPA — como en los casos Goldman Sachs y Keppel O&M.": "Legal basis of Singapore's anti-corruption system. The CPIB (Corrupt Practices Investigation Bureau) and the AGC issue \"Conditional Warnings\" — functionally equivalent to an NPA — as in the Goldman Sachs and Keppel O&M cases.",
   "Sección 5(b)(i) PCA — Soborno activo: hasta 5 años prisión / SGD 100.000 multa": "Section 5(b)(i) PCA — Active bribery: up to 5 years in prison / SGD 100,000 fine",
   "Conditional Warning — AGC/CPIB: suspende proceso ante pago y compliance": "Conditional Warning — AGC/CPIB: suspends proceedings upon payment and compliance",
   "Goldman Sachs Singapore (2020): SGD 3.9B confiscación + Conditional Warning": "Goldman Sachs Singapore (2020): SGD 3.9B confiscation + Conditional Warning",
   "Keppel O&M (2022): USD 105.5M + Conditional Warning AGC": "Keppel O&M (2022): USD 105.5M + AGC Conditional Warning",
   "Primera DPA formal de Singapur: Seatrium (abril 2026, post-dataset)": "Singapore's first formal DPA: Seatrium (April 2026, after the dataset)",
   "Sudáfrica · POCA 1998 · C-ADR 2024": "South Africa · POCA 1998 · C-ADR 2024",
   "Sudáfrica participa en 3 MJRs (ABB 2022, SAP 2024, McKinsey 2024). El C-ADR (Corporate Alternative Dispute Resolution), introducido en 2024, permite al NPA resolver casos sin juicio con \"punitive reparations\" bajo Sección 64(e) POCA.": "South Africa takes part in 3 MJRs (ABB 2022, SAP 2024, McKinsey 2024). C-ADR (Corporate Alternative Dispute Resolution), introduced in 2024, lets the NPA resolve cases without trial with \"punitive reparations\" under Section 64(e) POCA.",
   "POCA Sección 64(e) — Base legal para acuerdos de reparación punitiva": "POCA Section 64(e) — Legal basis for punitive reparation agreements",
   "C-ADR (Part 51 NPA Directive, feb 2024) — NTR formal para empresas": "C-ADR (Part 51 NPA Directive, Feb 2024) — formal NTR for companies",
   "Preserva persecución individual a pesar de la resolución corporativa": "Preserves individual prosecution despite the corporate resolution",
   "NPA evaluá recursos disponibles y extensión del juicio (interés público)": "The NPA assesses available resources and the length of a trial (public interest)",
   "ABB case: ZAR 1.56B restitución a Eskom vía SIU; SAP: restitución a Transnet": "ABB case: ZAR 1.56B restitution to Eskom via the SIU; SAP: restitution to Transnet",
   "Eurojust puede financiar JITs para países con recursos limitados": "Eurojust can fund JITs for countries with limited resources",
   "POCA texto →": "POCA text →",
   "Alemania · Ley de Infracciones Administrativas": "Germany · Administrative Offences Act",
   "Administrativa · multa regulatoria": "Administrative · regulatory fine",
   "Alemania no tiene responsabilidad penal corporativa directa. El OWiG permite multas regulatorias contra empresas por falla de supervisión. La Munich Public Prosecutor impuso EUR 395M a Siemens AG en 2008 bajo este marco.": "Germany has no direct corporate criminal liability. The OWiG allows regulatory fines on companies for supervision failures. The Munich Public Prosecutor imposed EUR 395M on Siemens AG in 2008 under this framework.",
   "§ 30 OWiG — Multa a persona jurídica por delito de representante": "§ 30 OWiG — Fine on a legal person for an offence by a representative",
   "§ 130 OWiG — Multa por falla de supervisión organizacional": "§ 130 OWiG — Fine for failure of organisational supervision",
   "Sin DPA/NPA formal — resoluciones negociadas de facto con fiscalía": "No formal DPA/NPA — resolutions negotiated de facto with prosecutors",
   "Siemens (2008): EUR 395M multa OWiG + USD 800M pena criminal DOJ": "Siemens (2008): EUR 395M OWiG fine + USD 800M DOJ criminal penalty",
   "Proyecto VerSanG (Verbandssanktionengesetz) — ley corporativa penal pendiente": "VerSanG draft (Verbandssanktionengesetz) — corporate criminal law pending",
   "Ley 27.401 — Responsabilidad Penal Empresaria": "Law 27.401 — Corporate Criminal Liability",
   "Argentina · noviembre 2017 · en vigor 2018": "Argentina · November 2017 · in force 2018",
   "Criminal · en desarrollo": "Criminal · developing",
   "Primera ley argentina de responsabilidad penal corporativa por corrupción. Introduce el acuerdo de colaboración eficaz — análogo al DPA/NPA. Argentina aún no ha participado como país enforcer en ningún MJR, limitando su capacidad de recupero.": "Argentina's first law on corporate criminal liability for corruption. Introduces the effective collaboration agreement — similar to a DPA/NPA. Argentina has not yet taken part as an enforcing country in any MJR, limiting its recovery capacity.",
   "Art. 2 — Responsabilidad penal de personas jurídicas privadas": "Art. 2 — Criminal liability of private legal persons",
   "Art. 18 — Acuerdo de colaboración eficaz: suspende proceso ante cooperación": "Art. 18 — Effective collaboration agreement: suspends proceedings upon cooperation",
   "Art. 23 — Exención de pena si hay programa de integridad efectivo": "Art. 23 — Exemption from penalty if there is an effective integrity programme",
   "OA (Oficina Anticorrupción) — supervisión de programas de compliance": "OA (Anti-Corruption Office) — oversight of compliance programmes",
   "UIF — Unidad de Información Financiera: seguimiento de flujos sospechosos": "UIF — Financial Information Unit: monitoring of suspicious flows",
   "Sin participación en MJRs al 2026: Argentina no figura entre las 12 jurisdicciones que concluyeron resoluciones. La OCDE estima en ~USD 12.600M (USD 2024) lo que debieron recibir en conjunto todos los países donde se pagaron los sobornos; no es un monto propio de Argentina.": "No participation in MJRs as of 2026: Argentina is not among the 12 jurisdictions that concluded resolutions. The OECD estimates at ~USD 12.6B (2024 USD) what all the countries where bribes were paid should have received jointly; it is not an amount specific to Argentina.",
   "CICC — Convención Interamericana contra la Corrupción": "IACAC — Inter-American Convention against Corruption",
   "OEA · 1996 · 35 estados parte": "OAS · 1996 · 35 states parties",
   "Internacional regional · OEA": "Regional international · OAS",
   "Primer instrumento internacional anticorrupción del mundo. Precede a la Convención OCDE. Argentina la ratificó en 1997 (Ley 24.759). MESICIC supervisa su implementación con revisiones por pares.": "The world's first international anti-corruption instrument. It predates the OECD Convention. Argentina ratified it in 1997 (Law 24.759). MESICIC oversees its implementation through peer reviews.",
   "Art. VI — Actos de corrupción que los estados deben tipificar": "Art. VI — Acts of corruption that states must criminalise",
   "Art. XIV — Asistencia y cooperación entre estados parte": "Art. XIV — Assistance and cooperation between states parties",
   "Art. XV — Medidas sobre bienes producto de la corrupción": "Art. XV — Measures on property derived from corruption",
   "MESICIC — Mecanismo de seguimiento de la CICC (revisiones por rondas)": "MESICIC — IACAC follow-up mechanism (review rounds)",
   "Argentina revisada en 5 rondas: avances en DDJJ y declaraciones juradas": "Argentina reviewed in 5 rounds: progress on asset disclosures",
   "Hong Kong (China) · Cap. 201": "Hong Kong (China) · Cap. 201",
   "Administrativa · SFC": "Administrative · SFC",
   "Hong Kong participa en 1 MJR (Goldman Sachs 2020) como jurisdicción no-Parte de la Convención OCDE. La SFC (Securities and Futures Commission) impuso una Disciplinary Action y multa de HKD 350M a Goldman Sachs Asia LLC.": "Hong Kong takes part in 1 MJR (Goldman Sachs 2020) as a non-Party jurisdiction to the OECD Convention. The SFC (Securities and Futures Commission) imposed a Disciplinary Action and a HKD 350M fine on Goldman Sachs Asia LLC.",
   "POBO Sección 9 — Soborno en el sector privado": "POBO Section 9 — Bribery in the private sector",
   "Securities and Futures Ordinance — SFC puede imponer sanciones disciplinarias": "Securities and Futures Ordinance — the SFC can impose disciplinary sanctions",
   "Goldman Sachs Asia (2020): HKD 350M (USD ~45M) disciplinary action SFC": "Goldman Sachs Asia (2020): HKD 350M (USD ~45M) SFC disciplinary action",
   "ICAC (Independent Commission Against Corruption) — investigación y enforcement": "ICAC (Independent Commission Against Corruption) — investigation and enforcement",
   "FATF / GAFI — Recomendaciones sobre Lavado de Activos": "FATF — Recommendations on Money Laundering",
   "Financial Action Task Force · 40 recomendaciones": "Financial Action Task Force · 40 recommendations",
   "Internacional · soft law": "International · soft law",
   "Las Recomendaciones FATF/GAFI son el estándar global contra el lavado de activos. Rec. 3 y 6 son directamente relevantes para los MJRs: criminalizan el lavado de activos producto de corrupción y el financiamiento a personas políticamente expuestas (PEPs).": "The FATF Recommendations are the global standard against money laundering. Recs. 3 and 6 are directly relevant to MJRs: they criminalise the laundering of corruption proceeds and address politically exposed persons (PEPs).",
   "Rec. 3 — Criminalización del lavado de activos producto de corrupción": "Rec. 3 — Criminalisation of laundering the proceeds of corruption",
   "Rec. 6 — Medidas contra PEPs (Politically Exposed Persons)": "Rec. 6 — Measures regarding PEPs (Politically Exposed Persons)",
   "Rec. 24/25 — Transparencia de beneficiarios finales de empresas y trusts": "Rec. 24/25 — Beneficial ownership transparency of companies and trusts",
   "Rec. 36-40 — Cooperación internacional y asistencia legal mutua": "Rec. 36-40 — International cooperation and mutual legal assistance",
   "Argentina en lista gris FATF 2023-2024: controles reforzados": "Argentina on the FATF grey list 2023-2024: enhanced controls",
   "Recomendaciones →": "Recommendations →",
   "Principios Wolfsberg — Anti-Bribery & Corruption": "Wolfsberg Principles — Anti-Bribery & Corruption",
   "Wolfsberg Group · 2017 actualizado": "Wolfsberg Group · updated 2017",
   "Sector privado · soft law": "Private sector · soft law",
   "Los 12 grandes bancos internacionales del Wolfsberg Group establecen estándares de compliance para el sector financiero. Directamente relevante para casos como Goldman Sachs, Credit Suisse y Société Générale en este monitor.": "The 12 large international banks of the Wolfsberg Group set compliance standards for the financial sector. Directly relevant to cases such as Goldman Sachs, Credit Suisse and Société Générale in this monitor.",
   "Principio 1 — Evaluación de riesgo de soborno y corrupción": "Principle 1 — Bribery and corruption risk assessment",
   "Principio 3 — Due diligence de clientes PEP y terceros de alto riesgo": "Principle 3 — Due diligence on PEP clients and high-risk third parties",
   "Principio 7 — Monitoreo de transacciones y red flags de corrupción": "Principle 7 — Transaction monitoring and corruption red flags",
   "Principio 10 — Reporte y escalamiento interno de sospechas": "Principle 10 — Internal reporting and escalation of suspicions",
   "Credit Suisse (2021): violación de controles ABC en múltiples jurisdicciones": "Credit Suisse (2021): breach of ABC controls in several jurisdictions",
   "Principios →": "Principles →",
   "🧡 Apoyar este proyecto — Donaciones voluntarias": "🧡 Support this project — voluntary donations",
   "Si este proyecto te resulta útil, podés apoyarlo con una donación voluntaria.": "If you find this project useful, you can support it with a voluntary donation.",
   "© 2026 Vicente H. Monteverde | Meaci. Todos los derechos reservados.": "© 2026 Vicente H. Monteverde | Meaci. All rights reserved.",
   "Datos: DOJ · SFO · PNF · OCDE 2026": "Data: DOJ · SFO · PNF · OECD 2026",
   "Buscar empresa...": "Search company...",
   "Buscar empresa o sector...": "Search company or sector...",
   "31 empresas": "31 companies",
   "Tecnología industrial · Alemania": "Industrial technology · Germany",
   "presencia AR": "presence in AR",
   "Tecnología eléctrica · Suiza": "Electrical technology · Switzerland",
   "Aeronáutica y defensa · Países Bajos / Francia": "Aerospace and defence · Netherlands / France",
   "Construcción e ingeniería · Brasil": "Construction and engineering · Brazil",
   "Petroquímica · Brasil": "Petrochemicals · Brazil",
   "Aeronáutica · Brasil": "Aviation · Brazil",
   "Motores y defensa · Reino Unido": "Engines and defence · United Kingdom",
   "Banca de inversión · Estados Unidos": "Investment banking · United States",
   "Software empresarial · Alemania": "Business software · Germany",
   "Consultoría de gestión · Estados Unidos": "Management consulting · United States",
   "Farmacéutica · Israel": "Pharmaceuticals · Israel",
   "Tecnología industrial y aeroespacial · Estados Unidos": "Industrial and aerospace technology · United States",
   "Banca · Suiza": "Banking · Switzerland",
   "Oil & Gas servicios · Reino Unido / Francia": "Oil & Gas services · United Kingdom / France",
   "Banca · Francia": "Banking · France",
   "sin presencia AR": "no presence in AR",
   "Commodities y minería · Suiza": "Commodities and mining · Switzerland",
   "Construcción naval y offshore · Singapur": "Shipbuilding and offshore · Singapore",
   "Equipos offshore y FPSO · Países Bajos": "Offshore equipment and FPSO · Netherlands",
   "Telecomunicaciones · Suecia": "Telecommunications · Sweden",
   "Telecomunicaciones · Países Bajos": "Telecommunications · Netherlands",
   "Banca · Sudáfrica": "Banking · South Africa",
   "Ingeniería y construcción · Reino Unido": "Engineering and construction · United Kingdom",
   "Petróleo y gas estatal · Brasil": "State oil and gas · Brazil",
   "Trading de commodities energéticos · Países Bajos": "Energy commodity trading · Netherlands",
   "Trading de petróleo · Chipre / Suiza": "Oil trading · Cyprus / Switzerland",
   "Gestión de residuos sanitarios · Estados Unidos": "Medical waste management · United States",
   "Alimentación / agroindústria · Brasil": "Food / agribusiness · Brazil",
   "Trading de commodities · Estados Unidos": "Commodity trading · United States",
   "Trading de commodities · Países Bajos": "Commodity trading · Netherlands",
   "Aviación civil · Brasil": "Civil aviation · Brazil",
   "Dispositivos médicos · Francia": "Medical devices · France",
   "15 empresas": "15 companies",
   "15 alertas": "15 alerts",
   "alta": "high",
   "media": "medium",
   "descartado": "discarded",
   "Descartado: Drillmec firmo un NPA con el DOJ el 19/11/2026 (USD 5,5 millones), sin resolucion de otra autoridad": "Discarded: Drillmec signed an NPA with the DOJ on 19 Nov 2026 (USD 5.5 million), with no resolution by another authority",
   "Descartado por análisis: Ultra Electronics (SFO, 2026) fue resuelto solo por la SFO, sin acción de Omán ni Argelia": "Discarded after analysis: Ultra Electronics (SFO, 2026) was resolved by the SFO alone, with no action by Oman or Algeria",
   "Descartado por análisis: Scoular (DOJ, 2026) fue resuelto solo por el DOJ, sin autoridad de otro país": "Discarded after analysis: Scoular (DOJ, 2026) was resolved by the DOJ alone, with no authority from another country",
   "Descartado: Serco Geografix es un DPA de 2019 por fraude doméstico al Ministerio de Justicia del Reino Unido, no soborno extranjero": "Discarded: Serco Geografix is a 2019 DPA for domestic fraud against the UK Ministry of Justice, not foreign bribery",
   "Descartado por análisis: TIGO Guatemala (DOJ, 2025) fue resuelto solo por el DOJ; Guatemala y Suecia investigaron pero no llegaron a una resolución": "Discarded after analysis: TIGO Guatemala (DOJ, 2025) was resolved by the DOJ alone; Guatemala and Sweden investigated but did not reach a resolution",
   "Senador con aumento (Enero 2026)": "Senator with the increase (January 2026)",
   "Senador sin aumento (desacoplado)": "Senator without the increase (opted out)",
   "Dieta base (2.500 módulos)": "Base allowance (2,500 units)",
   "Gastos representación (1.000 mód.)": "Representation expenses (1,000 units)",
   "Desarraigo +100km CABA (500 mód.)": "Relocation, +100 km from Buenos Aires City (500 units)",
   "Costo por sesión (72 sen.)": "Cost per session (72 senators)",
   "Senado de la Nación": "National Senate",
   "6 años": "6 years",
   "8 años": "8 years",
   "5 años": "5 years",
   "4 años": "4 years",
   "Directo · 3 por prov.": "Direct · 3 per province",
   "Directo · 3 por estado": "Direct · 3 per state",
   "Directo · 2 por estado": "Direct · 2 per state",
   "México": "Mexico",
   "Senado de la República": "Senate of the Republic",
   "🇲🇽 México": "🇲🇽 Mexico",
   "↓ Mínimo histórico": "↓ Historic low",
   "Caja de Ahorro USD": "USD savings account",
   "Tipo de cuenta": "Account type",
   "Nómina, bloques y distritos": "Roster, caucuses and districts",
   "Nómina, bloques y provincias": "Roster, caucuses and provinces",
   "composición vigente": "current composition",
   "Asistencia por diputado (NAPE)": "Attendance by deputy (NAPE)",
   "HCDN — estadísticas de asistencia (PDF)": "HCDN — attendance statistics (PDF)",
   "diaria (la HCDN publica por período)": "daily (the Chamber publishes by period)",
   "sin actualizar hoy (se conservan los valores anteriores)": "not updated today (previous values are kept)",
   "HCDN — portal de datos (CKAN)": "HCDN — data portal (CKAN)",
   "Presupuesto HCDN (crédito y devengado)": "Chamber budget (appropriation and accrued)",
   "Presupuesto Abierto — SAF 313": "Open Budget — SAF 313",
   "diaria (la fuente publica cortes periódicos)": "daily (the source publishes periodic cut-offs)",
   "Indicadores anuales de referencia (CRC, RPS, COLS, RLS, IAD, TVD)": "Annual reference indicators (CRC, RPS, COLS, RLS, IAD, TVD)",
   "Valores fijos en el HTML: se actualizan a mano cuando se publica el balance anual.": "Fixed values in the page: updated by hand when the annual review is published.",
   "año 2025": "year 2025",
   "COLS = $226.469.155.049 / 13 leyes =": "COLS = $226,469,155,049 / 13 laws =",
   "Reportes por partido y provincia": "Reports by party and province",
   "integración vigente": "current membership",
   "Versiones taquigráficas de las sesiones": "Verbatim records of the sessions",
   "diaria (hay sesiones de marzo a noviembre)": "daily (sessions run March to November)",
   "Dieta de los senadores (recibo oficial)": "Senators' allowance (official pay slip)",
   "senado.gob.ar (recibo oficial PDF)": "senado.gob.ar (official pay slip, PDF)",
   "El monitor revisa el recibo todos los días; si el período no avanza, el Senado no publicó uno nuevo.": "The monitor checks the pay slip daily; if the period does not move, the Senate has not published a new one.",
   "recibo de Enero 2026": "January 2026 pay slip",
   "diaria (el Senado publica un recibo por mes)": "daily (the Senate publishes one pay slip a month)",
   "Presupuesto del Senado (crédito vigente)": "Senate budget (current appropriation)",
   "Presupuesto Abierto — SAF 312": "Open Budget — SAF 312",
   "manual (valor escrito en las páginas)": "manual (value written in the pages)",
   "Valor fijo en el HTML: se actualiza a mano con el último corte de Presupuesto Abierto.": "Fixed value in the page: updated by hand with the latest Open Budget cut-off.",
   "ARS por habitante · ≈ USD 4.41": "ARS per inhabitant · ≈ USD 4.41",
   "Indicadores, Metodología y Bibliografía": "Indicators, methodology and bibliography",
   "$1.020 ARS/USD (promedio TC oficial 2025). Los valores en pesos surgen del Presupuesto Interno HCDN — Tesorería Parlamentaria 2025.": "$1,020 ARS/USD (2025 average official rate). The peso values come from the Chamber's internal budget — Parliamentary Treasury 2025.",
   "$881 M ARS por banca": "$881 M ARS per seat",
   "$4.818 ARS por habitante/año": "$4,818 ARS per inhabitant/year",
   "✓ Con datos": "✓ With data",
   "Sin dato SIL": "No SIL data",
   "$ ARS / habitante / año": "$ ARS / inhabitant / year",
   "Cargo sin titular informado": "Position with no holder reported",
   "Director/a": "Director",
   "Coordinador/a": "Coordinator",
   "Jefe/a de Área": "Area Head",
   "Subgerente/a": "Assistant Manager",
   "Director/a Nacional": "National Director",
   "Coordinador/a de Departamento": "Department Coordinator",
   "Jefe/a de Unidad": "Unit Head",
   "Subdirector/a": "Deputy Director",
   "Gerente/a": "Manager",
   "Subsecretario/a": "Undersecretary",
   "Jefe/a de Departamento": "Head of Department",
   "Director/a General": "Director General",
   "Intendente/a": "Intendant",
   "Presidente/a": "President",
   "Secretario/a": "Secretary",
   "Jefe/a de División": "Division Head",
   "Coordinador/a de División": "Division Coordinator",
   "Director/a Titular": "Full Director",
   "Vocal Titular": "Full board member",
   "Vocal Suplente": "Alternate board member",
   "Vocal": "Board member",
   "Vicepresidente/a": "Vice President",
   "Director/a Suplente": "Alternate Director",
   "Supervisor/a": "Supervisor",
   "Coordinador/a General": "General Coordinator",
   "Tesorero/a": "Treasurer",
   "Director/a Ejecutivo/a": "Executive Director",
   "Auditor/a Interno/a Titular": "Internal Auditor",
   "Asesor/a Presidencial": "Presidential adviser",
   "Ver documento →": "View document →",
   "Disponible Para Adjudicar": "Ready to award",
   "Sin dato": "No data",
   "Sin dato *": "No data *",
   "- vacante": "- vacant",
   "Activo": "Active",
   "Países Bajos": "Netherlands",
   "Singapur": "Singapore",
   "Suecia": "Sweden",
   "Chipre": "Cyprus",
   "No disponible": "Not available",
   "Juez": "Judge",
   "Solicitar DDJJ →": "Request disclosure →",
   "Diputado Nacional": "National Deputy",
   "Senador Nacional": "National Senator",
   "carga manual": "manual load",
   "Casos y resoluciones": "Cases and resolutions",
   "ninguna sin revisar": "none left to review",
   "Cargadas 73 de las 114 resoluciones del informe.": "73 of the 114 resolutions in the report loaded."
  };
  const R = [
    [/^hasta (\d{4}-\d{2}-\d{2})$/, "through $1"],
    [/^hasta (\d{4}-\d{2})$/, "through $1"],
    [/^publicado hasta (\d{4}-\d{2}-\d{2})$/, "published through $1"],
    [/^descargada el (\d{4}-\d{2}-\d{2})$/, "downloaded on $1"],
    [/^al (\d{4}-\d{2}-\d{2})$/, "as of $1"],
    [/^generado el (\d{4}-\d{2}-\d{2})$/, "generated on $1"],
    [/^consultadas hasta (\d{4}-\d{2}-\d{2})$/, "queried through $1"],
    [/^revisado el (\d{4}-\d{2}-\d{2})$/, "reviewed on $1"],
    [/^última publicada el (\d{4}-\d{2}-\d{2})$/, "latest published on $1"],
    [/^última sesión publicada: (\d{4}-\d{2}-\d{2})$/, "latest session published: $1"],
    [/^(\d+) coincidencias$/, "$1 matches"],
    [/^(\d+) reportes guardados\.$/, "$1 reports saved."],
    [/^(\d+) vectores$/, "$1 vectors"],
    [/^ejercicios? (\d{4}(?:-\d{4})?)$/, "fiscal year $1"],
    [/^ejercicio (\d{4}), consolidado al (.+)$/, "fiscal year $1, consolidated as of $2"],
    [/^ejercicio (\d{4}) cerrado$/, "fiscal year $1, closed"],
    [/^ejercicio (\d{4}) al (\d+) Diciembre (\d{4})$/, "fiscal year $1 as of $2 December $3"],
    [/^expedientes (\d{4}-\d{4})$/, "bills $1"],
    [/^año (\d{4})$/, "year $1"],
    [/^Período (\d+) (\S+) al (\S+)$/, "Session $1, $2 to $3"],
    [/^recibo de Enero (\d{4})$/, "January $1 pay slip"],
    [/^crédito vigente (\d{4}) al (\S+)$/, "current appropriation $1 as of $2"],
    [/^dic-(\d{4}) a mar-(\d{4})$/, "Dec $1 to Mar $2"],
    [/^archivo local (.+)$/, "local file $1"],
    [/^Cargadas (\d+) de las (\d+) resoluciones del informe\.$/, "$1 of the $2 resolutions in the report are loaded."],
    [/^(.*) sancionada en caso (.*) — USD (\S+)\. Filiales AR: sin razón social cargada$/, '$1 sanctioned in case $2 — USD $3. AR subsidiaries: no legal name loaded'],
    [/^(.*) sancionada en caso (.*) — USD (\S+)\. Filiales AR: (.*)$/, '$1 sanctioned in case $2 — USD $3. AR subsidiaries: $4'],
    [/^(\d+) revisadas \(última revisión (\S+)\) · (\d+) a revisar$/, '$1 reviewed (last review $2) · $3 to review'],
    [/^(\d+) casos$/, '$1 cases'], [/^(\d+) empresas$/, '$1 companies'], [/^(\d+) alertas$/, '$1 alerts'],
    [/^(.*[\d.,]+) mil M$/, '$1 bn'], [/^(\d+) de (\d+)$/, '$1 of $2'],
    [/^(USD|ARS|\$) ?([\d.,-]+) mil millones$/, '$1 $2 billion'],
    [/^(USD|ARS|\$) ?([\d.,-]+) millones$/, '$1 $2 million'],
    [/^(USD|ARS|\$) ?([\d.,-]+) mil$/, '$1 $2 thousand'],
  ];

  const originales = new WeakMap();   // nodo o elemento → texto en español
  let lang = 'es';

  function traducir(txt) {
    if (txt[0] === '[') {             // etiquetas de un gráfico, guardadas como lista
      try { return JSON.stringify(JSON.parse(txt).map(x => typeof x === 'string' ? traducir(x) : x)); } catch (e) {}
    }
    const limpio = txt.replace(/\s+/g, ' ').trim();
    if (!limpio) return txt;
    let en = Object.prototype.hasOwnProperty.call(T, limpio) ? T[limpio] : undefined;
    if (en === undefined) {
      for (const [re, por] of R) if (re.test(limpio)) { en = limpio.replace(re, por); break; }
    }
    if (en === undefined && limpio.includes(' · ')) {   // listas "A · B · C": se traduce cada parte conocida
      const partes = limpio.split(' · ').map(p => Object.prototype.hasOwnProperty.call(T, p) ? T[p] : p);
      if (partes.join(' · ') !== limpio) en = partes.join(' · ');
    }
    if (en === undefined) return txt;
    return txt.match(/^\s*/)[0] + en + txt.match(/\s*$/)[0];
  }

  // Números escritos a la argentina → formato inglés (28.975 → 28,975 · 12,5% → 12.5%).
  // Lo que ya está en formato inglés (1,234) no se toca.
  const numeros = t => t
    .replace(/(?<![\d.,])[1-9]\d{0,2}(?:\.\d{3})+(?:,\d+)?(?!\d|[.,]\d)/g, n => n.replace(/[.,]/g, c => c === '.' ? ',' : '.'))
    .replace(/(?<![\d.,])(\d+),(\d{1,2}|\d{4,})(?!\d|,\d)/g, '$1.$2');
  const aIngles = txt => {
    const en = traducir(txt);
    if (txt[0] === '[') {
      try { return JSON.stringify(JSON.parse(en).map(x => typeof x === 'string' ? numeros(x) : x)); } catch (e) {}
    }
    return numeros(en);
  };

  const fuera = el => !el || el.closest('script,style,[data-no-i18n]' + (CFG.excluir ? ',' + CFG.excluir : ''));

  function campo(obj, clave, leer, escribir) {
    const guardados = originales.get(obj) || {};
    const actual = leer();
    // Si la página reescribió el texto, ese es el nuevo original
    if (!guardados[clave] || (actual !== guardados[clave].es && actual !== guardados[clave].en))
      guardados[clave] = { es: actual, en: aIngles(actual) };
    originales.set(obj, guardados);
    const nuevo = guardados[clave][lang];
    if (nuevo !== actual) escribir(nuevo);
  }

  function nodo(n) {
    if (n.nodeType === 3) {
      if (!fuera(n.parentElement)) campo(n, 'txt', () => n.nodeValue, v => { n.nodeValue = v; });
      return;
    }
    if (n.nodeType !== 1 || fuera(n)) return;
    for (const a of ['title', 'placeholder'])
      if (n.hasAttribute(a)) campo(n, a, () => n.getAttribute(a), v => n.setAttribute(a, v));
    n.childNodes.forEach(nodo);
  }

  // Los gráficos en canvas: se traducen las etiquetas antes de cada dibujo
  if (window.Chart) Chart.register({
    id: 'i18n',
    beforeUpdate(chart) {
      const d = chart.data;
      if (d.labels) campo(d, 'labels', () => JSON.stringify(d.labels), v => { d.labels = JSON.parse(v); });
      d.datasets.forEach(s => { if (s.label) campo(s, 'label', () => s.label, v => { s.label = v; }); });
    },
  });

  // Botones ES / EN: si la página no los trae, se agregan al encabezado
  function botones() {
    if (document.querySelector('.lang-btn')) return;
    const estilo = document.createElement('style');
    estilo.textContent = '.lang-switch{display:inline-flex;gap:4px;margin-left:10px;vertical-align:middle;position:relative;z-index:20}' +
      '.lang-switch.flota{position:fixed;top:10px;right:12px;z-index:9999}' +
      '.lang-btn{background:#fff;border:1px solid #64748b;color:#334155;border-radius:6px;padding:3px 9px;font-size:11px;font-weight:600;cursor:pointer}' +
      '.lang-btn[aria-pressed=true]{background:#334155;color:#fff}';
    document.head.appendChild(estilo);
    const caja = document.createElement('div');
    caja.className = 'lang-switch';
    caja.setAttribute('data-no-i18n', '');
    caja.setAttribute('role', 'group');
    caja.setAttribute('aria-label', 'Idioma / Language');
    caja.innerHTML = '<button type="button" class="lang-btn" data-lang="es">ES</button><button type="button" class="lang-btn" data-lang="en">EN</button>';
    const donde = CFG.donde && document.querySelector(CFG.donde);
    if (!donde) caja.classList.add('flota');
    if (donde && CFG.alInicio) donde.insertBefore(caja, donde.children[1] || null);
    else (donde || document.body).appendChild(caja);
  }

  // Los enlaces a páginas que ya son bilingües llevan el idioma elegido
  function enlaces() {
    (CFG.enlaces || []).forEach(ruta => document.querySelectorAll('a[href^="' + ruta + '"]').forEach(a => {
      const u = new URL(a.getAttribute('href'), location.href);
      if (u.pathname !== ruta) return;
      if (lang === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang');
      a.setAttribute('href', u.pathname + u.search + u.hash);
    }));
  }

  const titulo = document.title;
  function poner(nuevo) {
    lang = nuevo;
    document.documentElement.lang = nuevo;
    try { localStorage.setItem('lang', nuevo); } catch (e) {}
    nodo(document.body);
    document.title = nuevo === 'en' ? traducir(titulo) : titulo;
    document.querySelectorAll('.lang-btn').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === nuevo));
    enlaces();
    if (window.Chart) Object.values(Chart.instances).forEach(c => c.update());
    if (CFG.manual && typeof window[CFG.manual] === 'function') window[CFG.manual](nuevo);
  }

  function iniciar() {
    botones();
    new MutationObserver(cambios => {
      if (lang === 'es') return;
      for (const c of cambios) {
        if (c.type === 'childList') c.addedNodes.forEach(nodo);
        else nodo(c.target);
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true,
                                attributes: true, attributeFilter: ['title', 'placeholder'] });
    document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => poner(b.dataset.lang)));
    let inicial = new URLSearchParams(location.search).get('lang');
    if (!inicial) { try { inicial = localStorage.getItem('lang'); } catch (e) {} }
    poner(inicial === 'en' ? 'en' : 'es');
    window.ponerIdioma = poner;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
