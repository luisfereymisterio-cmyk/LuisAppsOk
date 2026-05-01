const icons = {
  clipboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5h6"/><path d="M9 3h6v4H9z"/><path d="M5 5h3"/><path d="M16 5h3v16H5V5"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/><path d="m18 6 3-3"/><path d="M18 6h3v3"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h8l-1 8 11-13h-8z"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6v20h12V6z"/><path d="M14 2v4h4"/><path d="M8 13h8"/><path d="M8 17h5"/></svg>',
  export: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5h16l-6 7v5l-4 2v-7z"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5V3h11l3 3z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m5 12 4 4L19 6"/></svg>'
};

const state = {
  view: "topics",
  topicId: "flexsim-assembly",
  requirements: "El trabajo debe estar en formato paper para una revista tipo MDPI. Debe proponer un tema viable, permitir elegirlo y luego generar un documento final conectado con FlexSim, control estadistico de procesos, Lean Six Sigma, mejora de procesos, DMAIC, prototipos en Inventor, analisis de inventarios y seguridad industrial.",
  area: "Manufactura y operaciones",
  journal: "Processes (ISSN 2227-9717)",
  tab: "structure"
};

const topics = [
  {
    id: "flexsim-assembly",
    score: 94,
    title: "Simulacion de eventos discretos para mejorar el flujo en una linea de ensamble",
    tags: ["FlexSim", "DMAIC", "SPC", "Lean"],
    impact: "Alto",
    feasibility: "Alta",
    novelty: "Alta",
    abstract: "Este estudio propone una metodologia DMAIC apoyada en simulacion de eventos discretos para evaluar escenarios de balanceo, reducir WIP y controlar variabilidad en una linea de ensamble.",
    why: "Es el tema mas completo porque permite integrar modelo FlexSim, cartas de control, mejora de proceso, inventarios WIP y seguridad operacional en un solo paper."
  },
  {
    id: "spc-injection",
    score: 89,
    title: "Reduccion de variabilidad en procesos de inyeccion plastica mediante SPC y DOE",
    tags: ["SPC", "DOE", "Six Sigma", "Calidad"],
    impact: "Alto",
    feasibility: "Alta",
    novelty: "Media",
    abstract: "El paper evaluaria defectos criticos mediante cartas X-barra/R, capacidad de proceso y experimentos para estabilizar parametros de maquina.",
    why: "Muy fuerte para control estadistico, pero conecta menos naturalmente con inventarios y prototipos en Inventor."
  },
  {
    id: "inventory-safety",
    score: 86,
    title: "Politica de inventarios (s,S) con simulacion para una cadena de suministro con demanda estocastica",
    tags: ["Inventarios", "Simulacion", "ROP", "Servicio"],
    impact: "Alto",
    feasibility: "Media",
    novelty: "Media",
    abstract: "Integra punto de reorden, stock de seguridad y simulacion Monte Carlo para reducir quiebres de stock y costos de almacenamiento.",
    why: "Aprovecha talleres de ROP/inventarios, aunque requiere adaptar el componente de seguridad industrial."
  },
  {
    id: "cell-layout",
    score: 81,
    title: "Diseno de layout celular para reducir tiempos de ciclo en una planta metalmecanica",
    tags: ["Lean", "Inventor", "Layout", "FlexSim"],
    impact: "Media",
    feasibility: "Alta",
    novelty: "Media",
    abstract: "Combina VSM, diseno de prototipo de celda en Inventor y validacion con simulacion para comparar layouts actual y propuesto.",
    why: "Muy visual y practico para prototipos, con menos profundidad estadistica si no se agregan datos de variabilidad."
  },
  {
    id: "risk-fmea",
    score: 77,
    title: "Analisis de riesgos operacionales con FMEA y Bow-Tie en una planta quimica",
    tags: ["Seguridad", "FMEA", "DMAIC", "Procesos"],
    impact: "Media",
    feasibility: "Media",
    novelty: "Alta",
    abstract: "Propone priorizacion de riesgos, controles preventivos y un tablero de indicadores de seguridad para reducir eventos no deseados.",
    why: "Excelente para seguridad industrial, pero menos directo para FlexSim e inventarios."
  }
];

const sections = [
  ["Title", "Titulo claro con variable independiente, resultado esperado y sistema industrial.", "Simulacion de eventos discretos para mejorar el flujo y la seguridad operacional en una linea de ensamble"],
  ["Abstract", "Resumen estructurado con problema, metodo, resultados esperados y contribucion.", "Se propone un estudio aplicado que combina DMAIC, simulacion de eventos discretos en FlexSim, control estadistico de procesos y analisis de inventarios para mejorar el desempeno de una linea de ensamble. El modelo compara el estado actual con escenarios de balanceo, cambios de layout y politicas de WIP. Los resultados esperados son reduccion del tiempo de ciclo, menor inventario en proceso, estabilidad estadistica y disminucion de riesgos operacionales."],
  ["Keywords", "Cinco a ocho palabras clave.", "FlexSim; DMAIC; Lean Six Sigma; control estadistico de procesos; inventario en proceso; seguridad industrial; mejora de procesos"],
  ["1. Introduction", "Contexto, brecha, problema, objetivo general y objetivos especificos.", "Las organizaciones manufactureras requieren mejorar productividad sin aumentar la exposicion al riesgo. La variabilidad del proceso, el exceso de inventario en proceso y los layouts poco ergonomicos suelen generar atrasos, desperdicio y condiciones inseguras. Este paper plantea una metodologia integrada para diagnosticar, simular y mejorar una linea de ensamble usando herramientas de ingenieria industrial."],
  ["2. Materials and Methods", "Datos, supuestos, modelo FlexSim, DMAIC, SPC, Inventor e inventarios.", "La metodologia sigue las fases DMAIC. En Definir se delimita el proceso y se levanta el SIPOC. En Medir se registran tiempos, defectos, WIP, incidentes y demanda. En Analizar se aplican cartas de control, Pareto, capacidad del proceso y analisis de inventarios. En Mejorar se disena un prototipo de layout o dispositivo en Inventor y se prueban escenarios en FlexSim. En Controlar se establecen indicadores SPC, 5S, auditorias de seguridad y reglas de reposicion."],
  ["3. Results", "Resultados comparativos con tablas, graficas y escenarios.", "La seccion debe presentar el desempeno del estado actual frente a escenarios propuestos: tiempo de ciclo, throughput, utilizacion, WIP, nivel de servicio, defectos y matriz de riesgo. Se recomienda incluir una carta X-barra/R, histograma de tiempos, barras de WIP por estacion y tabla de escenarios FlexSim."],
  ["4. Discussion", "Interpretacion, comparacion con literatura y limitaciones.", "Los resultados se discuten desde la integracion de simulacion, Lean Six Sigma y seguridad industrial. La principal contribucion es convertir la mejora de proceso en una decision validada por datos y por experimentacion virtual antes de intervenir la planta real."],
  ["5. Conclusions", "Respuesta al objetivo, principales hallazgos y trabajo futuro.", "La aplicacion integrada permite seleccionar mejoras con mejor relacion impacto-factibilidad, reducir desperdicios y controlar riesgos. Como trabajo futuro se propone validar el modelo con datos reales de mayor periodo, ampliar la simulacion a turnos multiples y automatizar el monitoreo SPC."],
  ["Acknowledgments", "Reconocimientos opcionales.", ""],
  ["Conflicts of Interest", "Declaracion de conflicto de interes.", "The authors declare no conflict of interest."]
];

const app = document.querySelector("#app");

function render() {
  app.innerHTML = `
    <div class="shell">
      ${renderSidebar()}
      <main class="main">
        ${renderTopbar()}
        <section class="workspace">
          ${renderTopicsPanel()}
          ${renderBuilderPanel()}
          ${renderPreviewPanel()}
        </section>
      </main>
    </div>
    <div class="toast" id="toast">Listo</div>
  `;
  bindEvents();
  updateDynamicText();
}

function renderSidebar() {
  const items = [
    ["requirements", icons.clipboard, "Requisitos"],
    ["topics", icons.target, "Temas"],
    ["prompt", icons.spark, "Prompt maestro"],
    ["paper", icons.file, "Paper MDPI"],
    ["export", icons.export, "Exportar"]
  ];
  return `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">IE</div>
        <div><strong>PaperForge IE</strong><span>Productividad academica</span></div>
      </div>
      <nav class="nav">
        ${items.map(([id, icon, label]) => `<button class="${state.view === id ? "active" : ""}" data-view="${id}">${icon}<span>${label}</span></button>`).join("")}
      </nav>
      <p class="nav-note">Flujo recomendado: pega requisitos, elige tema, ajusta el prompt y exporta el paper base.</p>
      <div class="profile">
        <div class="brand">
          <div class="avatar">IE</div>
          <div><strong>Estudiante IE</strong><span>Manufactura y mejora</span></div>
        </div>
      </div>
    </aside>
  `;
}

function renderTopbar() {
  const words = getPaperMarkdown().split(/\s+/).filter(Boolean).length;
  return `
    <header class="topbar">
      <div>
        <h1>Temas y constructor de paper MDPI</h1>
        <p class="subtle">Selecciona un tema, adapta el prompt propio y genera una base de articulo academico.</p>
      </div>
      <div class="toolbar">
        <div class="select-wrap">
          <span>Proyecto actual</span>
          <select id="areaSelect">
            <option ${state.area === "Manufactura y operaciones" ? "selected" : ""}>Manufactura y operaciones</option>
            <option ${state.area === "Calidad y mejora continua" ? "selected" : ""}>Calidad y mejora continua</option>
            <option ${state.area === "Inventarios y cadena de suministro" ? "selected" : ""}>Inventarios y cadena de suministro</option>
            <option ${state.area === "Seguridad industrial" ? "selected" : ""}>Seguridad industrial</option>
          </select>
        </div>
        <div class="stat-card"><span>Progreso general</span><strong>${getProgress()}%</strong><div class="progress-line"><div style="width:${getProgress()}%"></div></div></div>
        <div class="stat-card"><span>Palabras</span><strong>${words.toLocaleString("es-EC")} / 6,000</strong></div>
        <button class="primary" id="saveProject">${icons.save} Guardar proyecto</button>
      </div>
    </header>
  `;
}

function renderTopicsPanel() {
  return `
    <section class="panel">
      <div class="panel-head">
        <div class="panel-head-row"><h2>Temas recomendados</h2><span class="tag">${icons.filter} Filtro activo</span></div>
        <div class="search-row"><input id="searchInput" placeholder="Buscar tema o palabra clave..." /></div>
        <div class="filter-row">
          <select id="tagFilter"><option value="">Todas las areas</option><option>FlexSim</option><option>SPC</option><option>Inventarios</option><option>Seguridad</option><option>Inventor</option></select>
        </div>
      </div>
      <div class="panel-body">
        <div class="topic-list" id="topicList">${topics.map(renderTopicCard).join("")}</div>
        <div class="hint-box">${icons.spark}<p><strong>Consejo:</strong> el primer tema es el mas balanceado para cumplir todas las asignaturas y escribirlo como paper aplicado tipo MDPI.</p></div>
      </div>
    </section>
  `;
}

function renderTopicCard(topic) {
  return `
    <article class="topic-card ${topic.id === state.topicId ? "selected" : ""}" data-topic="${topic.id}">
      <div class="score" style="--score:${topic.score}">${topic.score}</div>
      <div>
        <h3>${topic.title}</h3>
        <div class="tags">${topic.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}</div>
        <div class="topic-meta">
          <span>Impacto<strong>${topic.impact}</strong></span>
          <span>Factibilidad<strong>${topic.feasibility}</strong></span>
          <span>Novedad<strong>${topic.novelty}</strong></span>
        </div>
      </div>
      <button class="select-topic" title="Seleccionar tema">${topic.id === state.topicId ? icons.check : ""}</button>
    </article>
  `;
}

function renderBuilderPanel() {
  const selected = getTopic();
  const content = {
    requirements: renderRequirements(),
    topics: renderStructure(selected),
    prompt: renderPrompt(),
    paper: renderStructure(selected),
    export: renderExport()
  }[state.view];
  return `
    <section class="panel">
      <div class="panel-head">
        <div class="panel-head-row">
          <div><h2>${builderTitle()}</h2><p class="subtle">${selected.title}</p></div>
          <span class="tag">Tema seleccionado</span>
        </div>
      </div>
      ${state.view === "topics" || state.view === "paper" ? renderTabs() : ""}
      <div class="panel-body">${content}</div>
    </section>
  `;
}

function builderTitle() {
  return {
    requirements: "Requisitos del taller",
    topics: "Constructor de paper",
    prompt: "Prompt maestro propio",
    paper: "Contenido del paper",
    export: "Exportar entregables"
  }[state.view];
}

function renderTabs() {
  const tabs = [["structure", "Estructura"], ["content", "Contenido"], ["figures", "Tablas y figuras"], ["checklist", "Checklist"]];
  return `<div class="tabs">${tabs.map(([id, label]) => `<button class="tab ${state.tab === id ? "active" : ""}" data-tab="${id}">${label}</button>`).join("")}</div>`;
}

function renderRequirements() {
  const checks = [
    "Formato paper tipo MDPI",
    "Tema con datos medibles",
    "Ejemplo en FlexSim",
    "Control estadistico de procesos",
    "Lean Six Sigma y DMAIC",
    "Mejora de proceso",
    "Prototipo en Inventor",
    "Analisis de inventarios",
    "Aplicacion en seguridad industrial",
    "Resultados con tablas y figuras"
  ];
  return `
    <div class="requirements">
      <div class="field">
        <label>Requisitos recibidos</label>
        <textarea id="requirementsText">${state.requirements}</textarea>
      </div>
      <div class="field">
        <label>Matriz de cumplimiento</label>
        <div class="check-grid">
          ${checks.map(item => `<label class="check-item"><input type="checkbox" checked /> <span>${item}</span></label>`).join("")}
        </div>
      </div>
      <button class="primary" id="generateTopics">${icons.target} Recomendar tema</button>
    </div>
  `;
}

function renderStructure() {
  if (state.tab === "figures") return renderFiguresPlan();
  if (state.tab === "checklist") return renderChecklist();
  return `
    <div class="section-list">
      ${sections.map(([title, help, text], index) => `
        <details class="paper-section" ${index < 5 ? "open" : ""}>
          <summary>
            <span class="section-number">${index < 8 ? index + 1 : String.fromCharCode(57 + index)}</span>
            <span><h3>${title}</h3><p>${help}</p></span>
            <span class="words">${text.split(/\s+/).filter(Boolean).length} palabras</span>
          </summary>
          <textarea data-section="${index}">${text}</textarea>
        </details>
      `).join("")}
      <div class="button-row">
        <button class="primary" id="fillDraft">${icons.plus} Completar borrador</button>
        <button class="secondary" id="copyMarkdown">${icons.copy} Copiar markdown</button>
      </div>
    </div>
  `;
}

function renderFiguresPlan() {
  return `
    <div class="requirements">
      <div class="export-box"><h3>Figura 1. Flujo del sistema</h3><p>Diagrama de estaciones de la linea, entradas, salidas, buffers, inspeccion y transporte. Puede modelarse en FlexSim.</p></div>
      <div class="export-box"><h3>Figura 2. Modelo 3D o prototipo</h3><p>Captura de layout, fixture o puesto propuesto en Inventor, conectada con ergonomia y seguridad industrial.</p></div>
      <div class="export-box"><h3>Figura 3. Control estadistico</h3><p>Carta X-barra/R o I-MR para tiempos de ciclo, defectos o variable critica del proceso.</p></div>
      <div class="export-box"><h3>Tabla 1. Escenarios FlexSim</h3><p>Actual, balanceo de operadores, cambio de layout, politica WIP y escenario combinado.</p></div>
      <div class="export-box"><h3>Tabla 2. Inventarios</h3><p>ROP, stock de seguridad, nivel de servicio, costo de mantener inventario y faltantes.</p></div>
      <div class="export-box"><h3>Tabla 3. Seguridad</h3><p>Matriz FMEA o IPERC: peligro, causa, efecto, RPN/riesgo inicial, controles y riesgo residual.</p></div>
    </div>
  `;
}

function renderChecklist() {
  const items = [
    "El titulo incluye metodo, objetivo y sistema.",
    "El resumen no supera 250 palabras.",
    "La introduccion termina con objetivo general y contribucion.",
    "La metodologia explica DMAIC paso a paso.",
    "FlexSim tiene supuestos, distribuciones y escenarios.",
    "SPC incluye limites de control e interpretacion.",
    "Inventor se usa como prototipo o layout justificado.",
    "Inventarios incluyen ROP, stock de seguridad o WIP.",
    "Seguridad industrial incluye riesgo inicial y residual.",
    "Resultados comparan estado actual vs propuesto.",
    "Conclusiones responden a los objetivos.",
    "Referencias en estilo MDPI/APA consistente."
  ];
  return `<div class="requirements">${items.map(item => `<label class="check-item"><input type="checkbox" /> <span>${item}</span></label>`).join("")}</div>`;
}

function renderPrompt() {
  return `
    <div class="requirements">
      <textarea class="prompt-box" id="promptBox">${getMasterPrompt()}</textarea>
      <div class="button-row">
        <button class="primary" id="copyPrompt">${icons.copy} Copiar prompt</button>
        <button class="secondary" id="refreshPrompt">${icons.spark} Regenerar</button>
      </div>
    </div>
  `;
}

function renderExport() {
  return `
    <div class="export-panel">
      <div class="export-box"><h3>Paper en Markdown</h3><p>Genera un documento base con estructura de articulo, listo para pasarlo a Word o plantilla MDPI.</p></div>
      <button class="primary" id="downloadMarkdown">${icons.export} Descargar .md</button>
      <button class="secondary" id="copyMarkdown">${icons.copy} Copiar paper</button>
      <div class="export-box"><h3>Prompt maestro</h3><p>Incluye rol experto, pasos de trabajo, criterios de tema, conexiones con asignaturas y formato de salida.</p></div>
      <button class="secondary" id="copyPrompt">${icons.copy} Copiar prompt</button>
    </div>
  `;
}

function renderPreviewPanel() {
  return `
    <section class="panel">
      <div class="panel-head">
        <div class="panel-head-row">
          <h2>Vista previa MDPI</h2>
          <span class="tag">Articulo base</span>
        </div>
      </div>
      <div class="panel-body">
        <div class="journal-row">
          <select id="journalSelect">
            ${["Processes (ISSN 2227-9717)", "Sustainability", "Applied Sciences", "Safety"].map(j => `<option ${state.journal === j ? "selected" : ""}>${j}</option>`).join("")}
          </select>
          <div class="journal-logo">${state.journal.split(" ")[0].toLowerCase()}</div>
        </div>
        ${renderPaperPreview()}
      </div>
    </section>
  `;
}

function renderPaperPreview() {
  const selected = getTopic();
  return `
    <article class="paper-preview">
      <div class="article-label">Article</div>
      <h2>${sections[0][2]}</h2>
      <p class="author-line">Estudiante IE 1, Ing. Tutor 1</p>
      <p>Facultad de Ingenieria Industrial, Universidad, Ciudad, Pais</p>
      <p class="abstract"><strong>Abstract:</strong> ${sections[1][2]}</p>
      <p><strong>Keywords:</strong> ${sections[2][2]}</p>
      <h3>Graphical Abstract</h3>
      <div class="visual-strip">${Array.from({ length: 6 }, () => `<span class="station"></span>`).join("")}</div>
      <h3>Highlights</h3>
      <ul>
        <li>${selected.why}</li>
        <li>Integra simulacion, SPC, DMAIC, inventarios y seguridad industrial.</li>
        <li>Permite comparar estado actual y escenarios propuestos antes de implementar.</li>
      </ul>
      <div class="chart-grid">
        <div class="mini-chart"><strong>SPC - Carta X</strong><div class="spc-line"><svg viewBox="0 0 120 48"><polyline points="0,29 12,20 24,31 36,16 48,22 60,35 72,24 84,18 96,27 108,14 120,25" fill="none" stroke="#16202a" stroke-width="2"/></svg></div></div>
        <div class="mini-chart"><strong>Distribucion de ciclo</strong><div class="bars"><span style="height:24px"></span><span style="height:38px"></span><span style="height:48px"></span><span style="height:36px"></span><span style="height:20px"></span></div></div>
        <div class="mini-chart"><strong>WIP por estacion</strong><div class="bars"><span style="height:42px"></span><span style="height:31px"></span><span style="height:25px"></span><span style="height:18px"></span><span style="height:14px"></span></div></div>
      </div>
      <h3>Metodologia aplicada</h3>
      <div class="method-strip">
        ${["Definir", "Medir", "Analizar", "Simular", "Mejorar", "Controlar"].map((label, i) => `<div class="method-step"><span class="circle">${i + 1}</span><span>${label}</span></div>`).join("")}
      </div>
      <h3>1. Introduction</h3>
      <p>${sections[3][2]}</p>
      <h3>2. Materials and Methods</h3>
      <p>${sections[4][2]}</p>
    </article>
  `;
}

function getTopic() {
  return topics.find(topic => topic.id === state.topicId) || topics[0];
}

function getProgress() {
  const filled = sections.filter(([, , text]) => text.trim().length > 0).length;
  return Math.round((filled / sections.length) * 100);
}

function getMasterPrompt() {
  const selected = getTopic();
  return `Actua como experto en ingenieria industrial, metodologia de investigacion y redaccion academica tipo MDPI.

Objetivo: ayudarme a desarrollar un taller en formato paper a partir de los requisitos que te dare. Primero analiza los requisitos, luego propone temas viables y solo despues de que yo escoja uno genera el documento final.

Requisitos del taller:
${state.requirements}

Tema recomendado actual:
${selected.title}

Asignaturas que deben conectarse obligatoriamente:
1. Simulacion de procesos con FlexSim: proponer un modelo de eventos discretos, entidades, recursos, colas, escenarios y metricas.
2. Control estadistico de procesos: definir variable critica, cartas de control, capacidad y lectura de estabilidad.
3. Lean Six Sigma y DMAIC: organizar la metodologia en Definir, Medir, Analizar, Mejorar y Controlar.
4. Mejora de proceso: comparar estado actual vs propuesto con indicadores de productividad, calidad y tiempo.
5. Diseno de prototipos en Inventor: sugerir layout, fixture, puesto o dispositivo y explicar su funcion.
6. Analisis de inventarios: incluir ROP, stock de seguridad, WIP, nivel de servicio o costos de inventario.
7. Seguridad industrial: incorporar matriz de riesgos, FMEA/IPERC, controles y riesgo residual.

Proceso que debes seguir:
Paso 1: revisar requisitos y detectar restricciones de formato, datos, tema y entregables.
Paso 2: proponer 5 temas con puntaje de impacto, factibilidad, novedad y disponibilidad de datos.
Paso 3: recomendar el mejor tema y justificar por que cumple todas las asignaturas.
Paso 4: esperar mi seleccion o confirmacion del tema.
Paso 5: generar un paper con estructura MDPI: Title, Abstract, Keywords, Introduction, Materials and Methods, Results, Discussion, Conclusions, Acknowledgments, Conflicts of Interest y References.
Paso 6: incluir tablas sugeridas, figuras sugeridas, variables, formulas, supuestos de simulacion, escenarios FlexSim, indicadores SPC, matriz DMAIC, inventarios y seguridad.
Paso 7: redactar en tono academico, claro, con conectores, sin inventar datos como reales; si faltan datos, usar valores hipoteticos marcados como ejemplo.

Formato de salida esperado:
- Primero una matriz de temas recomendados.
- Despues una pregunta para que yo escoja el tema.
- Cuando confirme, entregar el paper completo en formato editable con tablas en Markdown y referencias sugeridas.`;
}

function getPaperMarkdown() {
  return sections.map(([title, , text]) => `## ${title}\n\n${text || "_Pendiente._"}`).join("\n\n");
}

function bindEvents() {
  document.querySelectorAll("[data-view]").forEach(button => {
    button.addEventListener("click", () => {
      state.view = button.dataset.view;
      render();
    });
  });
  document.querySelectorAll("[data-topic]").forEach(card => {
    card.addEventListener("click", () => {
      state.topicId = card.dataset.topic;
      sections[0][2] = getTopic().title.charAt(0).toUpperCase() + getTopic().title.slice(1);
      sections[1][2] = getTopic().abstract;
      render();
    });
  });
  document.querySelectorAll("[data-tab]").forEach(button => {
    button.addEventListener("click", () => {
      state.tab = button.dataset.tab;
      render();
    });
  });
  document.querySelectorAll("[data-section]").forEach(textarea => {
    textarea.addEventListener("input", () => {
      sections[Number(textarea.dataset.section)][2] = textarea.value;
      updateDynamicText();
    });
  });
  const requirements = document.querySelector("#requirementsText");
  if (requirements) requirements.addEventListener("input", () => state.requirements = requirements.value);
  const area = document.querySelector("#areaSelect");
  if (area) area.addEventListener("change", () => state.area = area.value);
  const journal = document.querySelector("#journalSelect");
  if (journal) journal.addEventListener("change", () => {
    state.journal = journal.value;
    render();
  });
  const search = document.querySelector("#searchInput");
  if (search) search.addEventListener("input", filterTopics);
  const filter = document.querySelector("#tagFilter");
  if (filter) filter.addEventListener("change", filterTopics);
  addClick("#copyPrompt", () => copyText(getMasterPrompt(), "Prompt copiado"));
  addClick("#copyMarkdown", () => copyText(getPaperMarkdown(), "Paper copiado"));
  addClick("#downloadMarkdown", downloadMarkdown);
  addClick("#saveProject", () => {
    localStorage.setItem("paperforge-ie", JSON.stringify({ state, sections }));
    showToast("Proyecto guardado en este navegador");
  });
  addClick("#generateTopics", () => {
    state.view = "topics";
    render();
    showToast("Temas recomendados actualizados");
  });
  addClick("#refreshPrompt", () => {
    const promptBox = document.querySelector("#promptBox");
    if (promptBox) promptBox.value = getMasterPrompt();
    showToast("Prompt regenerado");
  });
  addClick("#fillDraft", () => {
    fillDraft();
    render();
    showToast("Borrador completado");
  });
}

function addClick(selector, handler) {
  document.querySelectorAll(selector).forEach(element => element.addEventListener("click", handler));
}

function filterTopics() {
  const query = document.querySelector("#searchInput").value.toLowerCase();
  const tag = document.querySelector("#tagFilter").value;
  const list = document.querySelector("#topicList");
  list.innerHTML = topics
    .filter(topic => (!query || `${topic.title} ${topic.tags.join(" ")}`.toLowerCase().includes(query)) && (!tag || topic.tags.includes(tag)))
    .map(renderTopicCard)
    .join("");
  document.querySelectorAll("[data-topic]").forEach(card => {
    card.addEventListener("click", () => {
      state.topicId = card.dataset.topic;
      sections[0][2] = getTopic().title.charAt(0).toUpperCase() + getTopic().title.slice(1);
      sections[1][2] = getTopic().abstract;
      render();
    });
  });
}

function updateDynamicText() {
  const preview = document.querySelector(".paper-preview");
  if (preview) preview.outerHTML = renderPaperPreview();
}

function copyText(text, message) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showToast(message)).catch(() => fallbackCopy(text, message));
  } else {
    fallbackCopy(text, message);
  }
}

function fallbackCopy(text, message) {
  const scratch = document.createElement("textarea");
  scratch.value = text;
  scratch.setAttribute("readonly", "");
  scratch.style.position = "fixed";
  scratch.style.left = "-9999px";
  document.body.appendChild(scratch);
  scratch.select();
  try {
    document.execCommand("copy");
    showToast(message);
  } catch {
    showToast("No se pudo copiar");
  }
  scratch.remove();
}

function downloadMarkdown() {
  const blob = new Blob([getPaperMarkdown()], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "paper-mdpi-ingenieria-industrial.md";
  link.click();
  URL.revokeObjectURL(url);
  showToast("Archivo markdown generado");
}

function fillDraft() {
  const selected = getTopic();
  sections[5][2] = `Para el tema "${selected.title}", se recomienda reportar una mejora esperada de 10% a 20% en tiempo de ciclo, reduccion de WIP y menor exposicion al riesgo. Estos valores deben reemplazarse por datos reales o por resultados de simulacion cuando el modelo FlexSim este terminado.`;
  sections[6][2] = "La discusion debe contrastar los beneficios productivos con la factibilidad de implementacion, el costo de inventario y la seguridad del operador. Tambien debe explicar por que la simulacion reduce el riesgo de probar cambios directamente en planta.";
  sections[7][2] = "El paper concluye que la integracion de FlexSim, SPC, DMAIC, prototipado e inventarios permite formular mejoras verificables y sostenibles. El enfoque es aplicable a lineas de ensamble, celdas de manufactura y procesos logisticos internos.";
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem("paperforge-ie"));
    if (saved?.state) Object.assign(state, saved.state);
    if (Array.isArray(saved?.sections)) {
      saved.sections.forEach((section, index) => {
        if (sections[index] && section[2] !== undefined) sections[index][2] = section[2];
      });
    }
  } catch {
    localStorage.removeItem("paperforge-ie");
  }
}

restore();
render();
