const initialPlots = [
  {
    id: "TL-01",
    name: "Talhao Norte",
    crop: "Soja",
    hectares: 128,
    municipality: "Sorriso, MT",
    coordinates: "12.5471 S / 55.7118 W",
    status: "green",
    ndvi: 0.81,
    delta: 0.03,
    affectedArea: "4 ha",
    issue: "Vigor estavel e cobertura uniforme.",
    agronomist: "Marina Costa",
    whatsapp: "+55 65 99971-1221",
    lastScan: "05 mai 2026, 08:10",
    source: "Copernicus Data Space",
    history: [0.69, 0.73, 0.76, 0.78, 0.79, 0.81],
    zones: [
      { id: "N1", fill: "#8cdf8a", stroke: "#c7ffcb" },
      { id: "N2", fill: "#7bd99c", stroke: "#d7ffd4" },
      { id: "N3", fill: "#90e494", stroke: "#dbffd8" },
      { id: "N4", fill: "#7ed883", stroke: "#c4ffc8" }
    ],
    alerts: [
      {
        when: "28 abr 2026, 08:05",
        severity: "Baixa",
        summary: "Pequena variacao em borda leste. Sem envio de WhatsApp.",
        sent: false
      }
    ]
  },
  {
    id: "TL-02",
    name: "Pivoto 4",
    crop: "Milho",
    hectares: 94,
    municipality: "Lucas do Rio Verde, MT",
    coordinates: "13.0741 S / 55.9110 W",
    status: "yellow",
    ndvi: 0.58,
    delta: -0.07,
    affectedArea: "11 ha",
    issue: "Queda localizada no setor sudoeste, sugerindo inicio de estresse hidrico.",
    agronomist: "Rafael Gama",
    whatsapp: "+55 65 99931-8342",
    lastScan: "05 mai 2026, 08:15",
    source: "Copernicus Data Space",
    history: [0.76, 0.73, 0.7, 0.66, 0.63, 0.58],
    zones: [
      { id: "P1", fill: "#93dc79", stroke: "#d9ffca" },
      { id: "P2", fill: "#f3c367", stroke: "#ffe1a1" },
      { id: "P3", fill: "#ffb55c", stroke: "#ffe1a1" },
      { id: "P4", fill: "#a4de88", stroke: "#ddffd2" }
    ],
    alerts: [
      {
        when: "05 mai 2026, 08:18",
        severity: "Media",
        summary: "NDVI caiu 10.8% em relacao ao ciclo anterior. WhatsApp enviado ao agronomo.",
        sent: true
      },
      {
        when: "30 abr 2026, 08:11",
        severity: "Baixa",
        summary: "Faixa amarela surgindo em reboleira do setor 3.",
        sent: false
      }
    ]
  },
  {
    id: "TL-03",
    name: "Fazenda Horizonte - Quadra 7",
    crop: "Soja",
    hectares: 146,
    municipality: "Campo Novo do Parecis, MT",
    coordinates: "13.6454 S / 57.8739 W",
    status: "red",
    ndvi: 0.39,
    delta: -0.22,
    affectedArea: "32 ha",
    issue: "Queda abrupta concentrada no miolo do talhao. Sinal compativel com estresse hidrico ou ataque inicial de praga.",
    agronomist: "Ana Luiza Prado",
    whatsapp: "+55 65 99871-6621",
    lastScan: "05 mai 2026, 08:22",
    source: "Copernicus Data Space",
    history: [0.82, 0.79, 0.73, 0.66, 0.55, 0.39],
    zones: [
      { id: "Q1", fill: "#9edc7a", stroke: "#d8ffc7" },
      { id: "Q2", fill: "#f6c45f", stroke: "#ffe8a5" },
      { id: "Q3", fill: "#ff6b6b", stroke: "#ffd2d2" },
      { id: "Q4", fill: "#ff8a58", stroke: "#ffe2c1" }
    ],
    alerts: [
      {
        when: "05 mai 2026, 08:24",
        severity: "Alta",
        summary: "Mapa mostra hotspot vermelho em 32 ha. WhatsApp com localizacao exata enviado.",
        sent: true
      },
      {
        when: "30 abr 2026, 08:23",
        severity: "Media",
        summary: "Perda progressiva no setor central. Recomendado vistoriar em ate 24 horas.",
        sent: true
      }
    ]
  },
  {
    id: "TL-04",
    name: "Corredor Leste",
    crop: "Milho",
    hectares: 71,
    municipality: "Nova Mutum, MT",
    coordinates: "13.8264 S / 56.0749 W",
    status: "green",
    ndvi: 0.77,
    delta: 0.02,
    affectedArea: "2 ha",
    issue: "Indice dentro da faixa ideal.",
    agronomist: "Marina Costa",
    whatsapp: "+55 65 99971-1221",
    lastScan: "05 mai 2026, 08:05",
    source: "Copernicus Data Space",
    history: [0.68, 0.7, 0.72, 0.74, 0.75, 0.77],
    zones: [
      { id: "L1", fill: "#88de89", stroke: "#d8ffd8" },
      { id: "L2", fill: "#7fd18c", stroke: "#c8ffd7" },
      { id: "L3", fill: "#99e09f", stroke: "#ddffe2" },
      { id: "L4", fill: "#90dd8c", stroke: "#d7ffd5" }
    ],
    alerts: []
  }
];

const initialAlerts = [
  {
    id: "AL-3201",
    plotId: "TL-03",
    plotName: "Fazenda Horizonte - Quadra 7",
    when: "05 mai 2026, 08:24",
    severity: "Alta",
    sent: true,
    summary: "Queda de NDVI de 0.55 para 0.39. Hotspot vermelho confirmado no setor central."
  },
  {
    id: "AL-3194",
    plotId: "TL-02",
    plotName: "Pivoto 4",
    when: "05 mai 2026, 08:18",
    severity: "Media",
    sent: true,
    summary: "Reducao localizada em 11 ha no setor sudoeste."
  },
  {
    id: "AL-3169",
    plotId: "TL-03",
    plotName: "Fazenda Horizonte - Quadra 7",
    when: "30 abr 2026, 08:23",
    severity: "Media",
    sent: true,
    summary: "Perda progressiva de vigor detectada no miolo do talhao."
  },
  {
    id: "AL-3158",
    plotId: "TL-01",
    plotName: "Talhao Norte",
    when: "28 abr 2026, 08:05",
    severity: "Baixa",
    sent: false,
    summary: "Variao leve em borda leste, abaixo do limiar de disparo."
  }
];

const state = {
  plots: structuredClone(initialPlots),
  alerts: structuredClone(initialAlerts),
  toast: null
};

const app = document.getElementById("app");

window.addEventListener("hashchange", render);
document.addEventListener("click", handleClick);
document.addEventListener("submit", handleSubmit);

if (!window.location.hash) {
  window.location.hash = "#/talhoes";
} else {
  render();
}

function render() {
  const route = getRoute();
  const activePlot = getPlot(route.plotId) || getPlot("TL-03");

  app.innerHTML = `
    <div class="shell">
      ${renderSidebar(route)}
      <main class="main">
        ${renderTopbar(route, activePlot)}
        <section class="workspace">
          ${renderView(route, activePlot)}
        </section>
      </main>
    </div>
    ${renderToast()}
  `;
}

function getRoute() {
  const hash = window.location.hash.replace(/^#/, "");
  const parts = hash.split("/").filter(Boolean);
  if (!parts.length || parts[0] === "talhoes") {
    return { view: "plots" };
  }
  if (parts[0] === "cadastro") {
    return { view: "form" };
  }
  if (parts[0] === "alertas") {
    return { view: "alerts" };
  }
  if (parts[0] === "talhao" && parts[1]) {
    return { view: "detail", plotId: parts[1] };
  }
  return { view: "plots" };
}

function renderSidebar(route) {
  const navGroups = [
    {
      label: "Visao do cliente",
      items: [
        {
          href: "#/talhoes",
          key: "plots",
          title: "Visao geral",
          text: "Talhoes e status visual",
          icon: iconGrid()
        },
        {
          href: "#/talhao/TL-03",
          key: "detail",
          title: "Mapa do talhao",
          text: "Area afetada e localizacao",
          icon: iconMap()
        }
      ]
    },
    {
      label: "Operacao interna",
      items: [
        {
          href: "#/cadastro",
          key: "form",
          title: "Cadastro",
          text: "Novo talhao e responsavel",
          icon: iconPlus(),
          admin: true
        },
        {
          href: "#/alertas",
          key: "alerts",
          title: "Historico tecnico",
          text: "Envios e severidade",
          icon: iconBell(),
          admin: true
        }
      ]
    }
  ];

  return `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">
          <div class="logo">
            <span class="logo-sigil">${iconLeaf()}</span>
            <div class="brand-copy">
              <span class="eyebrow">Sentinel-2 / NDVI Ops</span>
              <h1>Projeto Satelite</h1>
            </div>
          </div>
        </div>
        <p class="sidebar-copy">
          Monitoramento automatico de soja e milho com imagens gratuitas do Sentinel-2 e alertas via WhatsApp para o agronomo certo.
        </p>
      </div>

      <nav class="sidebar-nav">
        ${navGroups
          .map(
            (group) => `
              <div class="nav-group">
                <span class="eyebrow">${group.label}</span>
                <div class="nav-group-list">
                  ${group.items
                    .map(
                      (item) => `
                        <a class="nav-item ${route.view === item.key ? "active" : ""} ${item.admin ? "nav-item-admin" : ""}" href="${item.href}">
                          <span class="nav-icon">${item.icon}</span>
                          <span class="nav-copy">
                            <strong>${item.title}</strong>
                            <span>${item.text}</span>
                          </span>
                        </a>
                      `
                    )
                    .join("")}
                </div>
              </div>
            `
          )
          .join("")}
      </nav>

      <div class="sidebar-foot">
        <span class="eyebrow">Leitura ideal</span>
        <h3>Cliente vê mapa. Operacao fica separada.</h3>
        <p class="tiny">
          A historia principal fica na visao geral e no mapa do talhao. Cadastro e logs entram como apoio tecnico.
        </p>
        <div class="badge-row">
          <span class="chip"><strong>Cliente</strong> visual</span>
          <span class="chip"><strong>Admin</strong> separado</span>
        </div>
      </div>
    </aside>
  `;
}

function renderTopbar(route, activePlot) {
  const titles = {
    plots: {
      title: "Visao geral para o cliente",
      text: "A home agora apresenta apenas o que ajuda a entender o produto: os talhoes, o status visual e o acesso ao mapa."
    },
    form: {
      title: "Area administrativa de cadastro",
      text: "Esta parte fica separada da experiencia principal do cliente e concentra o setup tecnico do talhao."
    },
    detail: {
      title: activePlot.name,
      text: "O mapa agora domina a tela para a leitura ser imediata: onde esta o problema e qual area precisa de visita."
    },
    alerts: {
      title: "Area administrativa de alertas",
      text: "Timeline tecnica de severidade e confirmacao de envio, separada da visao principal do cliente."
    }
  };

  const current = titles[route.view];
  const isAdminView = route.view === "form" || route.view === "alerts";
  return `
    <header class="topbar">
      <div>
        <span class="eyebrow">Copernicus Data Space / Sentinel-2 L2A</span>
        <h2>${current.title}</h2>
        <p>${current.text}</p>
        <div class="chip-row">
          <span class="chip"><strong>Fonte:</strong> Copernicus</span>
          <span class="chip"><strong>Ciclo:</strong> 5 dias</span>
          <span class="chip"><strong>Modo:</strong> ${isAdminView ? "operacao interna" : "visao cliente"}</span>
        </div>
      </div>
      <div class="kpi-row">
        <div class="kpi-box">
          <span class="eyebrow">${isAdminView ? "Talhoes ativos" : "Talhoes visiveis"}</span>
          <span class="kpi-value">${state.plots.length}</span>
        </div>
        <div class="kpi-box">
          <span class="eyebrow">${isAdminView ? "Envios" : "Talhao em foco"}</span>
          <span class="kpi-value mono">${isAdminView ? `${state.alerts.filter((alert) => alert.sent).length} ok` : "TL-03"}</span>
        </div>
      </div>
    </header>
  `;
}

function renderView(route, activePlot) {
  if (route.view === "form") return renderFormView();
  if (route.view === "detail") return renderDetailView(activePlot);
  if (route.view === "alerts") return renderAlertsView();
  return renderPlotsView();
}

function renderPlotsView() {
  const featuredPlot = getPlot("TL-03");

  return `
    <div class="workspace-grid">
      <section class="hero-card">
        <div class="hero-copy">
          <span class="eyebrow">Entrada do cliente</span>
          <h3>O produto precisa parecer visual antes de parecer tecnico.</h3>
          <p>
            Em vez de parecer um painel interno, a home mostra so o essencial: quais talhoes estao bem, qual pede atencao e qual mapa vale abrir agora.
          </p>
          <div class="cta-row">
            <a class="button" href="#/talhao/TL-03">Abrir talhao critico</a>
            <a class="button-secondary" href="#/talhoes">Ver todos os talhoes</a>
          </div>
        </div>
        <div class="hero-map">
          ${renderOverviewMap()}
          <div class="map-overlay">
            <div class="scanline"></div>
            <span class="signal" style="top: 39%; left: 62%;"></span>
          </div>
        </div>
      </section>

      <section class="panel">
        <div class="list-head">
          <div>
            <span class="eyebrow">Caso em destaque</span>
            <h3>${featuredPlot.name}</h3>
            <p>${featuredPlot.issue}</p>
          </div>
          <span class="status-pill ${statusClass(featuredPlot.status)}">
            <span class="status-dot"></span>
            ${statusLabel(featuredPlot.status)}
          </span>
        </div>
        <div class="featured-story" style="margin-top: 22px;">
          <div class="featured-map-preview">
            ${renderHeatmapPreview(featuredPlot)}
          </div>
          <div class="demo-flow">
            <div class="flow-step">
              <span class="eyebrow">Status visual</span>
              <strong>${featuredPlot.affectedArea} com possivel problema</strong>
              <p class="tiny">A area critica aparece em vermelho para chamar a atencao sem precisar ler muito.</p>
            </div>
            <div class="flow-step">
              <span class="eyebrow">Saude da vegetacao</span>
              <strong>Indice atual ${featuredPlot.ndvi.toFixed(2)}</strong>
              <p class="tiny">Quanto menor o indice, maior a chance de existir estresse, falha ou praga.</p>
            </div>
            <div class="flow-step">
              <span class="eyebrow">Acao rapida</span>
              <strong>WhatsApp para ${featuredPlot.agronomist}</strong>
              <p class="tiny">O responsavel recebe o alerta com mapa e localizacao para ir direto ao ponto.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="panel">
        <div class="list-head">
          <div>
            <span class="eyebrow">Talhoes da fazenda</span>
            <h3>Talhoes em monitoramento</h3>
            <p>Cards visuais para o cliente abrir o mapa certo, sem graficos de painel interno.</p>
          </div>
          <a class="button-secondary" href="#/talhao/${featuredPlot.id}">Abrir mapa em destaque</a>
        </div>
        <div class="plot-grid" style="margin-top: 22px;">
          ${state.plots.map((plot) => renderPlotCard(plot)).join("")}
        </div>
      </section>
    </div>
  `;
}

function renderPlotCard(plot) {
  return `
    <article class="plot-card">
      <div class="plot-head">
        <div>
          <span class="plot-name">${plot.name}</span>
          <div class="plot-meta">
            <span>${plot.crop}</span>
            <span>•</span>
            <span>${plot.hectares} ha</span>
            <span>•</span>
            <span>${plot.municipality}</span>
          </div>
        </div>
        <span class="status-pill ${statusClass(plot.status)}">
          <span class="status-dot"></span>
          ${statusLabel(plot.status)}
        </span>
      </div>

      <div class="plot-visual">
        <div class="plot-preview">
          ${renderHeatmapPreview(plot)}
        </div>
        <div class="plot-summary">
          <div class="metric-box">
            <span class="metric-label">Saude da vegetacao</span>
            <span class="metric-value">${plot.ndvi.toFixed(2)}</span>
          </div>
          <div class="metric-box">
            <span class="metric-label">Area com sinal de problema</span>
            <span class="metric-value">${plot.affectedArea}</span>
          </div>
          <p class="tiny">${plot.issue}</p>
        </div>
      </div>

      <div class="card-actions">
        <a class="button-secondary" href="#/talhao/${plot.id}">Abrir mapa</a>
      </div>
    </article>
  `;
}

function renderFormView() {
  return `
    <section class="form-shell">
      <div class="panel">
        <div class="form-header">
          <div>
            <span class="eyebrow">Tela 2 / Cadastro de talhao</span>
            <h3>Formulario simples, feito uma vez</h3>
            <p>Nome, area, localizacao e contato do agronomo. Depois a analise automatica assume tudo.</p>
          </div>
        </div>

        <form id="plot-form">
          <div class="field-grid">
            <div class="field-group">
              <label for="plot-name">Nome do talhao</label>
              <input id="plot-name" name="plotName" placeholder="Ex.: Talhao Oeste 12" required />
            </div>
            <div class="field-group">
              <label for="plot-crop">Cultura</label>
              <select id="plot-crop" name="crop">
                <option value="Soja">Soja</option>
                <option value="Milho">Milho</option>
              </select>
            </div>
            <div class="field-group">
              <label for="plot-area">Area em hectares</label>
              <input id="plot-area" name="hectares" type="number" min="1" placeholder="85" required />
            </div>
            <div class="field-group">
              <label for="plot-loc">Localizacao</label>
              <input id="plot-loc" name="coordinates" placeholder="Lat/Lon ou referencia do mapa" required />
            </div>
            <div class="field-group">
              <label for="plot-agro">Agronomo responsavel</label>
              <input id="plot-agro" name="agronomist" placeholder="Nome completo" required />
            </div>
            <div class="field-group">
              <label for="plot-whatsapp">WhatsApp</label>
              <input id="plot-whatsapp" name="whatsapp" placeholder="+55 65 99999-9999" required />
            </div>
            <div class="field-group full">
              <label for="plot-notes">Observacoes de cadastro</label>
              <textarea id="plot-notes" name="notes" placeholder="Ex.: perimetro desenhado no mapa, acesso principal pela estrada leste, talhao sob pivoto."></textarea>
            </div>
          </div>
          <div class="panel-actions" style="margin-top: 18px;">
            <button class="button" type="submit">Salvar talhao</button>
            <a class="button-secondary" href="#/talhoes">Cancelar</a>
          </div>
        </form>
      </div>

      <div class="detail-column">
        <section class="panel">
          <span class="eyebrow">Perimetro e georreferencia</span>
          <h3>Bloco pronto para lat/lon ou desenho no mapa</h3>
          <p class="metric-copy">
            Na demo, basta mostrar que o talhao fica conectado ao mapa e nao exige novo preenchimento a cada analise.
          </p>
          <div class="map-canvas" style="height: 310px; min-height: 310px; margin-top: 18px;">
            ${renderMiniDrawingMap()}
            <div class="map-chips">
              <div class="map-chip-cluster">
                <span class="map-tag primary">modo desenho</span>
                <span class="map-tag">snap em borda</span>
              </div>
            </div>
            <div class="map-legend">
              <strong>Fluxo simples</strong>
              <p class="tiny">Marque o talhao, salve o agronomo e deixe o monitoramento rodar sozinho nos proximos ciclos.</p>
            </div>
          </div>
        </section>

        <section class="panel">
          <span class="eyebrow">Pitch hook</span>
          <h3>Por que impressiona rapido</h3>
          <div class="micro-list" style="margin-top: 16px;">
            <div class="micro-item">
              <span class="micro-swatch" style="background: linear-gradient(180deg, #67f1c9, #7ed9ff);"></span>
              <div class="micro-copy">
                <strong>Sem hardware</strong>
                <p>Satellite gratuito no lugar de sensor caro em campo.</p>
              </div>
              <div class="micro-time">Opex baixo</div>
            </div>
            <div class="micro-item">
              <span class="micro-swatch" style="background: linear-gradient(180deg, #ffb55c, #ffe07a);"></span>
              <div class="micro-copy">
                <strong>Acao pratica</strong>
                <p>O alerta ja diz onde o agronomo deve ir primeiro.</p>
              </div>
              <div class="micro-time">Decisao clara</div>
            </div>
            <div class="micro-item">
              <span class="micro-swatch" style="background: linear-gradient(180deg, #ff6b6b, #ff9865);"></span>
              <div class="micro-copy">
                <strong>Tempo de reacao</strong>
                <p>Antes da perda aparecer a olho nu na fazenda inteira.</p>
              </div>
              <div class="micro-time">Antecipacao</div>
            </div>
          </div>
        </section>
      </div>
    </section>
  `;
}

function renderDetailView(plot) {
  const deltaClass = plot.delta >= 0 ? "up" : "down";
  const deltaPrefix = plot.delta >= 0 ? "+" : "";
  return `
    <div class="detail-layout">
      <section class="map-stage">
        <div class="panel-header">
          <div>
            <span class="eyebrow">Mapa do talhao</span>
            <h3>${plot.name}</h3>
            <p>Leitura visual primeiro: onde esta a area afetada, qual a intensidade e onde a equipe precisa ir.</p>
          </div>
          <div class="chip-row">
            <span class="chip"><strong>${plot.crop}</strong> • ${plot.hectares} ha</span>
            <span class="chip"><strong>Ultima cena</strong> ${plot.lastScan}</span>
          </div>
        </div>
        <div class="map-canvas">
          <div class="map-chips">
            <div class="map-chip-cluster">
              <span class="map-tag primary">ndvi ${plot.ndvi.toFixed(2)}</span>
              <span class="map-tag">${plot.lastScan}</span>
            </div>
            <div class="map-chip-cluster">
              <span class="map-tag">${plot.affectedArea} afetados</span>
              <span class="map-tag">${plot.coordinates}</span>
            </div>
          </div>
          ${renderHeatmap(plot)}
          <div class="map-overlay">
            <div class="scanline"></div>
          </div>
          <div class="hotspot-label">
            <strong>Area mais critica</strong>
            <span class="tiny">${plot.issue}</span>
          </div>
          <div class="map-legend">
            <strong>Legenda NDVI</strong>
            <p class="tiny">Vermelho = estresse ou falha, amarelo = atencao, verde = vegetacao saudavel.</p>
            <div class="legend-scale"></div>
            <div class="legend-row">
              <span>0.20</span>
              <span>0.50</span>
              <span>0.85</span>
            </div>
          </div>
        </div>
        <div class="detail-bottom-panels">
          <section class="panel">
            <span class="eyebrow">Leitura do mapa</span>
            <h3>Resumo rapido</h3>
            <div class="metric-stack" style="margin-top: 18px;">
              <div class="metric-box">
                <span class="metric-label">Saude da vegetacao</span>
                <span class="metric-value">${plot.ndvi.toFixed(2)}</span>
              </div>
              <div class="metric-box">
                <span class="metric-label">Variacao recente</span>
                <span class="metric-value">${deltaPrefix}${plot.delta.toFixed(2)}</span>
                <span class="metric-delta ${deltaClass}">${plot.delta >= 0 ? "Recuperando" : "Em queda"}</span>
              </div>
              <div class="metric-box">
                <span class="metric-label">Area com sinal de problema</span>
                <span class="metric-value">${plot.affectedArea}</span>
              </div>
              <div class="metric-box">
                <span class="metric-label">Localizacao</span>
                <span class="metric-value mono">${plot.coordinates}</span>
              </div>
            </div>
            <p class="metric-copy" style="margin-top: 18px;">${plot.issue}</p>
          </section>

          <section class="panel">
            <span class="eyebrow">Historico curto</span>
            <h3>Ultimos alertas deste talhao</h3>
            <div class="history-list" style="margin-top: 16px;">
              ${plot.alerts.length ? plot.alerts.slice(0, 2).map(renderPlotAlert).join("") : `<div class="history-item"><div class="history-copy"><strong>Nenhum alerta recente</strong><p>Indice dentro da curva esperada.</p></div><div class="history-meta">Sem disparo</div></div>`}
            </div>
          </section>
        </div>
      </section>

      <div class="detail-column">
        <section class="panel">
          <span class="eyebrow">Acao recomendada</span>
          <h3>O que fazer agora</h3>
          <div class="big-number">${plot.affectedArea}</div>
          <p class="metric-copy">
            O principal numero para o cliente aqui e a area sob atencao. Essa leitura visual ajuda a perceber o tamanho do problema antes da visita.
          </p>
          <div class="alert-list" style="margin-top: 16px;">
            <div class="alert-item">
              <span class="alert-swatch" style="background: linear-gradient(180deg, #67f1c9, #7ed9ff);"></span>
              <div class="alert-copy">
                <strong class="alert-title">Responsavel</strong>
                <p>${plot.agronomist}</p>
              </div>
              <div class="alert-meta">${plot.whatsapp}</div>
            </div>
            <div class="alert-item">
              <span class="alert-swatch" style="background: linear-gradient(180deg, #ffb55c, #ffe07a);"></span>
              <div class="alert-copy">
                <strong class="alert-title">Janela de acao</strong>
                <p>Enviar equipe de campo em ate 24 horas.</p>
              </div>
              <div class="alert-meta">Prioridade alta</div>
            </div>
          </div>
          <div class="panel-actions" style="margin-top: 18px;">
            <button class="button" data-action="analyze" data-id="${plot.id}">Atualizar leitura</button>
          </div>
        </section>

        <section class="whatsapp-card">
          <div class="phone-head">
            <div class="phone-contact">
              <span class="phone-avatar">WA</span>
              <div>
                <strong>WhatsApp do agronomo</strong>
                <div class="tiny">${plot.agronomist}</div>
              </div>
            </div>
            <span class="ghost-tag">enviado</span>
          </div>
          <div class="message-stack">
            <div class="message system">
              Projeto Satelite detectou uma queda anormal de NDVI no talhao ${plot.name}.
              <small>${plot.lastScan}</small>
            </div>
            <div class="message outbound">
              Area afetada: ${plot.affectedArea}. Severidade: ${severityFromStatus(plot.status)}. Localizacao exata: ${plot.coordinates}. Verificar setor central com urgencia.
              <small>Mapa anexado automaticamente</small>
            </div>
          </div>
        </section>
      </div>
    </div>
  `;
}

function renderAlertsView() {
  return `
    <div class="stack table-shell">
      <section class="hero-card">
        <div class="hero-copy">
          <span class="eyebrow">Tela 4 / Historico de alertas</span>
          <h3>Todos os disparos em ordem cronologica, com severidade e confirmacao de envio.</h3>
          <p>
            Esta e a tela que fecha o storytelling: da deteccao no mapa ao WhatsApp entregue, com trilha de auditoria simples e legivel para o produtor.
          </p>
          <div class="chip-row">
            <span class="chip"><strong>${state.alerts.length}</strong> eventos registrados</span>
            <span class="chip"><strong>${state.alerts.filter((alert) => alert.sent).length}</strong> WhatsApps enviados</span>
            <span class="chip"><strong>${state.alerts.filter((alert) => alert.severity === "Alta").length}</strong> alertas altos</span>
          </div>
        </div>
        <div class="hero-map">
          ${renderTimelineGraphic()}
          <div class="map-overlay">
            <div class="scanline"></div>
          </div>
        </div>
      </section>

      <section class="panel">
        <div class="panel-header">
          <div>
            <span class="eyebrow">Timeline operacional</span>
            <h3>Alertas consolidados da fazenda</h3>
            <p>Severidade, talhao, horario e confirmacao de envio do WhatsApp no mesmo lugar.</p>
          </div>
          <a class="button-secondary" href="#/talhoes">Voltar aos talhoes</a>
        </div>
        <div class="table-list" style="margin-top: 20px;">
          <div class="table-row header">
            <div>ID</div>
            <div>Talhao</div>
            <div>Resumo</div>
            <div>Severidade</div>
            <div>WhatsApp</div>
          </div>
          ${state.alerts.map(renderAlertRow).join("")}
        </div>
      </section>
    </div>
  `;
}

function renderAlertRow(alert) {
  return `
    <div class="table-row">
      <div class="mono">${alert.id}</div>
      <div>
        <strong>${alert.plotName}</strong>
        <p class="tiny">${alert.when}</p>
      </div>
      <div>${alert.summary}</div>
      <div>
        <span class="severity-pill ${severityClass(alert.severity)}">${alert.severity}</span>
      </div>
      <div class="${alert.sent ? "success-pill" : ""}">${alert.sent ? "Enviado" : "Nao enviado"}</div>
    </div>
  `;
}

function renderPlotAlert(alert) {
  return `
    <div class="history-item">
      <span class="alert-swatch" style="background: ${severityGradient(alert.severity)};"></span>
      <div class="history-copy">
        <strong>${alert.severity}</strong>
        <p>${alert.summary}</p>
      </div>
      <div class="history-meta">${alert.when}<br />${alert.sent ? "WhatsApp enviado" : "Somente log"}</div>
    </div>
  `;
}

function renderSparkline(history, status, key) {
  const width = 260;
  const height = 64;
  const min = Math.min(...history) - 0.04;
  const max = Math.max(...history) + 0.04;
  const gradientId = `spark-${key}-${status}`;
  const points = history
    .map((value, index) => {
      const x = (index / (history.length - 1)) * width;
      const y = height - ((value - min) / (max - min)) * height;
      return `${x},${y}`;
    })
    .join(" ");
  const last = history[history.length - 1];
  const lastX = width;
  const lastY = height - ((last - min) / (max - min)) * height;
  return `
    <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="${gradientId}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="${status === "red" ? "#ff6b6b" : status === "yellow" ? "#ffb55c" : "#67f1c9"}" />
          <stop offset="100%" stop-color="#7ed9ff" />
        </linearGradient>
      </defs>
      <polyline
        fill="none"
        stroke="url(#${gradientId})"
        stroke-width="4"
        stroke-linecap="round"
        stroke-linejoin="round"
        points="${points}"
      />
      <circle cx="${lastX}" cy="${lastY}" r="5" fill="#edf7f5" />
    </svg>
  `;
}

function renderGauge(greenCount, yellowCount, redCount) {
  const total = Math.max(greenCount + yellowCount + redCount, 1);
  const green = (greenCount / total) * 360;
  const yellow = (yellowCount / total) * 360;
  return `
    <svg viewBox="0 0 260 260" aria-hidden="true">
      <defs>
        <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#67f1c9" />
          <stop offset="100%" stop-color="#7ed9ff" />
        </linearGradient>
        <linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffb55c" />
          <stop offset="100%" stop-color="#ffe07a" />
        </linearGradient>
        <linearGradient id="g3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff6b6b" />
          <stop offset="100%" stop-color="#ff9865" />
        </linearGradient>
      </defs>
      <g transform="translate(130 130)">
        <circle r="86" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="24"></circle>
        <circle
          r="86"
          fill="none"
          stroke="url(#g1)"
          stroke-width="24"
          stroke-linecap="round"
          stroke-dasharray="${(green / 360) * 540} 540"
          transform="rotate(-90)"
        ></circle>
        <circle
          r="86"
          fill="none"
          stroke="url(#g2)"
          stroke-width="24"
          stroke-linecap="round"
          stroke-dasharray="${(yellow / 360) * 540} 540"
          transform="rotate(${green - 90})"
        ></circle>
        <circle
          r="86"
          fill="none"
          stroke="url(#g3)"
          stroke-width="24"
          stroke-linecap="round"
          stroke-dasharray="${((redCount / total) * 540).toFixed(2)} 540"
          transform="rotate(${green + yellow - 90})"
        ></circle>
        <text x="0" y="-4" fill="#edf7f5" text-anchor="middle" font-size="38" font-weight="700">${total}</text>
        <text x="0" y="26" fill="#92a8b8" text-anchor="middle" font-size="14">talhoes ativos</text>
      </g>
    </svg>
  `;
}

function renderOverviewMap() {
  return `
    <svg viewBox="0 0 700 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="field-a" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1f4c3a" />
          <stop offset="100%" stop-color="#0d2d24" />
        </linearGradient>
        <linearGradient id="field-b" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2f6041" />
          <stop offset="100%" stop-color="#173427" />
        </linearGradient>
      </defs>
      <rect width="700" height="360" fill="#091219"></rect>
      <path d="M35 42 L312 24 L308 146 L32 154 Z" fill="url(#field-a)" stroke="rgba(255,255,255,0.08)"></path>
      <path d="M341 30 L670 38 L650 156 L334 164 Z" fill="url(#field-b)" stroke="rgba(255,255,255,0.08)"></path>
      <path d="M44 188 L318 180 L308 336 L54 322 Z" fill="url(#field-b)" stroke="rgba(255,255,255,0.08)"></path>
      <path d="M348 182 L660 176 L674 320 L340 332 Z" fill="url(#field-a)" stroke="rgba(255,255,255,0.08)"></path>
      <rect x="402" y="208" width="110" height="74" rx="18" fill="rgba(255,107,107,0.72)"></rect>
      <rect x="515" y="206" width="82" height="76" rx="16" fill="rgba(255,181,92,0.68)"></rect>
      <circle cx="467" cy="248" r="38" fill="rgba(255,107,107,0.14)" stroke="rgba(255,107,107,0.72)" stroke-width="2"></circle>
    </svg>
  `;
}

function renderMiniDrawingMap() {
  return `
    <svg viewBox="0 0 640 360" preserveAspectRatio="none" aria-hidden="true">
      <rect width="640" height="360" fill="#0b171d"></rect>
      <path d="M88 88 L222 54 L310 124 L266 252 L118 286 L58 188 Z" fill="rgba(103,241,201,0.14)" stroke="#67f1c9" stroke-width="3" stroke-dasharray="8 8"></path>
      <circle cx="88" cy="88" r="7" fill="#67f1c9"></circle>
      <circle cx="222" cy="54" r="7" fill="#67f1c9"></circle>
      <circle cx="310" cy="124" r="7" fill="#67f1c9"></circle>
      <circle cx="266" cy="252" r="7" fill="#67f1c9"></circle>
      <circle cx="118" cy="286" r="7" fill="#67f1c9"></circle>
      <circle cx="58" cy="188" r="7" fill="#67f1c9"></circle>
      <text x="356" y="106" fill="#edf7f5" font-size="22" font-family="Bahnschrift, Segoe UI, sans-serif">Perimetro do talhao</text>
      <text x="356" y="142" fill="#92a8b8" font-size="16" font-family="Consolas, monospace">lat/lon ou desenho direto no mapa</text>
      <text x="356" y="188" fill="#92a8b8" font-size="16" font-family="Consolas, monospace">Sentinel-2 alinhado ao mesmo poligono nos proximos ciclos</text>
    </svg>
  `;
}

function renderHeatmap(plot) {
  const [z1, z2, z3, z4] = plot.zones;
  return `
    <svg viewBox="0 0 980 620" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="8" result="blur"></feGaussianBlur>
          <feMerge>
            <feMergeNode in="blur"></feMergeNode>
            <feMergeNode in="SourceGraphic"></feMergeNode>
          </feMerge>
        </filter>
      </defs>
      <g opacity="0.22">
        <path d="M0 90 H980" stroke="rgba(255,255,255,0.18)" />
        <path d="M0 186 H980" stroke="rgba(255,255,255,0.08)" />
        <path d="M0 282 H980" stroke="rgba(255,255,255,0.08)" />
        <path d="M0 378 H980" stroke="rgba(255,255,255,0.08)" />
        <path d="M0 474 H980" stroke="rgba(255,255,255,0.08)" />
        <path d="M0 570 H980" stroke="rgba(255,255,255,0.18)" />
      </g>
      <g opacity="0.18">
        <path d="M140 0 V620" stroke="rgba(255,255,255,0.12)" />
        <path d="M300 0 V620" stroke="rgba(255,255,255,0.06)" />
        <path d="M460 0 V620" stroke="rgba(255,255,255,0.06)" />
        <path d="M620 0 V620" stroke="rgba(255,255,255,0.06)" />
        <path d="M780 0 V620" stroke="rgba(255,255,255,0.12)" />
      </g>

      <path d="M122 86 L774 64 L900 212 L846 504 L214 554 L78 354 Z" fill="rgba(11, 24, 10, 0.2)" stroke="rgba(232, 255, 230, 0.28)" stroke-width="3"></path>
      <path d="M154 120 L498 96 L444 310 L126 344 Z" fill="${z1.fill}" stroke="${z1.stroke}" stroke-width="2.5"></path>
      <path d="M516 100 L754 92 L858 228 L626 282 Z" fill="${z2.fill}" stroke="${z2.stroke}" stroke-width="2.5"></path>
      <path d="M136 362 L450 326 L420 512 L210 534 L92 430 Z" fill="${z3.fill}" stroke="${z3.stroke}" stroke-width="2.5"></path>
      <path d="M470 308 L838 252 L792 492 L444 522 Z" fill="${z4.fill}" stroke="${z4.stroke}" stroke-width="2.5"></path>

      <circle cx="338" cy="428" r="92" fill="rgba(255,107,107,0.16)" filter="url(#glow)"></circle>
      <circle cx="338" cy="428" r="34" fill="rgba(255,107,107,0.78)" filter="url(#glow)"></circle>
      <path d="M338 374 L338 458" stroke="#fff1f1" stroke-width="4" stroke-linecap="round"></path>
      <path d="M290 428 H386" stroke="#fff1f1" stroke-width="4" stroke-linecap="round"></path>

      <text x="178" y="146" fill="rgba(4, 12, 16, 0.82)" font-size="18" font-family="Consolas, monospace">${z1.id}</text>
      <text x="610" y="146" fill="rgba(4, 12, 16, 0.82)" font-size="18" font-family="Consolas, monospace">${z2.id}</text>
      <text x="178" y="394" fill="rgba(255, 255, 255, 0.72)" font-size="18" font-family="Consolas, monospace">${z3.id}</text>
      <text x="602" y="364" fill="rgba(4, 12, 16, 0.82)" font-size="18" font-family="Consolas, monospace">${z4.id}</text>
    </svg>
  `;
}

function renderHeatmapPreview(plot) {
  const [z1, z2, z3, z4] = plot.zones;
  return `
    <svg viewBox="0 0 360 220" preserveAspectRatio="none" aria-hidden="true">
      <rect width="360" height="220" fill="#0a1316"></rect>
      <path d="M40 40 L290 26 L330 84 L300 184 L78 198 L26 118 Z" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" stroke-width="2"></path>
      <path d="M58 56 L186 48 L170 112 L44 120 Z" fill="${z1.fill}" stroke="${z1.stroke}" stroke-width="1.6"></path>
      <path d="M192 50 L278 44 L316 98 L226 114 Z" fill="${z2.fill}" stroke="${z2.stroke}" stroke-width="1.6"></path>
      <path d="M52 128 L166 120 L154 188 L80 194 L34 154 Z" fill="${z3.fill}" stroke="${z3.stroke}" stroke-width="1.6"></path>
      <path d="M172 118 L306 102 L290 182 L164 190 Z" fill="${z4.fill}" stroke="${z4.stroke}" stroke-width="1.6"></path>
      <circle cx="126" cy="148" r="20" fill="rgba(255,107,107,0.58)"></circle>
      <circle cx="126" cy="148" r="9" fill="#ffeaea"></circle>
    </svg>
  `;
}

function renderTimelineGraphic() {
  return `
    <svg viewBox="0 0 700 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="line-a" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#67f1c9" />
          <stop offset="100%" stop-color="#7ed9ff" />
        </linearGradient>
        <linearGradient id="line-b" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#ffb55c" />
          <stop offset="100%" stop-color="#ffe07a" />
        </linearGradient>
        <linearGradient id="line-c" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#ff6b6b" />
          <stop offset="100%" stop-color="#ff9865" />
        </linearGradient>
      </defs>
      <rect width="700" height="360" fill="#091219"></rect>
      <g opacity="0.15">
        <path d="M44 50 H656" stroke="#edf7f5"></path>
        <path d="M44 110 H656" stroke="#edf7f5"></path>
        <path d="M44 170 H656" stroke="#edf7f5"></path>
        <path d="M44 230 H656" stroke="#edf7f5"></path>
        <path d="M44 290 H656" stroke="#edf7f5"></path>
      </g>
      <polyline fill="none" stroke="url(#line-a)" stroke-width="5" points="56,252 140,226 224,214 308,198 392,178 476,162 560,148 644,136"></polyline>
      <polyline fill="none" stroke="url(#line-b)" stroke-width="5" points="56,196 140,204 224,192 308,174 392,188 476,154 560,132 644,148"></polyline>
      <polyline fill="none" stroke="url(#line-c)" stroke-width="5" points="56,140 140,158 224,174 308,182 392,168 476,124 560,86 644,72"></polyline>
      <circle cx="560" cy="86" r="10" fill="#ff6b6b"></circle>
      <circle cx="644" cy="72" r="12" fill="#ff9865"></circle>
      <text x="474" y="96" fill="#edf7f5" font-size="18" font-family="Bahnschrift, Segoe UI, sans-serif">Escalada de alerta alto</text>
    </svg>
  `;
}

function handleClick(event) {
  const analyzeButton = event.target.closest("[data-action='analyze']");
  if (analyzeButton) {
    analyzePlot(analyzeButton.dataset.id);
  }
}

function handleSubmit(event) {
  if (event.target.id !== "plot-form") return;
  event.preventDefault();
  const form = new FormData(event.target);
  const crop = form.get("crop");
  const plotId = `TL-${String(state.plots.length + 1).padStart(2, "0")}`;
  const ndvi = crop === "Soja" ? 0.72 : 0.68;
  const newPlot = {
    id: plotId,
    name: String(form.get("plotName")).trim(),
    crop,
    hectares: Number(form.get("hectares")),
    municipality: "Novo cadastro",
    coordinates: String(form.get("coordinates")).trim(),
    status: "green",
    ndvi,
    delta: 0.01,
    affectedArea: "0 ha",
    issue: "Primeiro processamento aguardando janela do proximo mosaico Sentinel-2.",
    agronomist: String(form.get("agronomist")).trim(),
    whatsapp: String(form.get("whatsapp")).trim(),
    lastScan: "Aguardando primeira analise",
    source: "Copernicus Data Space",
    history: [ndvi - 0.04, ndvi - 0.03, ndvi - 0.02, ndvi - 0.01, ndvi, ndvi],
    zones: [
      { id: "A1", fill: "#8cdf8a", stroke: "#d8ffd8" },
      { id: "A2", fill: "#80d88d", stroke: "#cfffd3" },
      { id: "A3", fill: "#93dd97", stroke: "#dbffe0" },
      { id: "A4", fill: "#7fd786", stroke: "#ceffd0" }
    ],
    alerts: []
  };

  state.plots.unshift(newPlot);
  pushToast("Talhao cadastrado", `${newPlot.name} entrou na lista e sera analisado no proximo ciclo do Sentinel-2.`);
  window.location.hash = "#/talhoes";
}

function analyzePlot(plotId) {
  const plot = getPlot(plotId);
  if (!plot) return;

  const next = simulateAnalysis(plot);
  Object.assign(plot, next);

  if (next.newAlert) {
    state.alerts.unshift(next.newAlert);
    plot.alerts.unshift({
      when: next.newAlert.when,
      severity: next.newAlert.severity,
      summary: next.newAlert.summary,
      sent: next.newAlert.sent
    });
  }

  pushToast(
    "Analise concluida",
    next.newAlert
      ? `${plot.name}: ${next.newAlert.severity.toLowerCase()} severidade detectada e WhatsApp ${next.newAlert.sent ? "enviado" : "registrado"}.`
      : `${plot.name}: nova cena processada sem anomalia relevante.`
  );

  render();
}

function simulateAnalysis(plot) {
  const baseDate = "07 mai 2026, 09:10";
  const severity = severityFromStatus(plot.status);

  if (plot.status === "red") {
    const ndvi = Math.max(0.31, plot.ndvi - 0.03);
    return {
      ndvi,
      delta: -0.03,
      status: "red",
      lastScan: baseDate,
      affectedArea: "35 ha",
      issue: "Nova queda confirmada no setor central com expansao para a borda sul.",
      history: [...plot.history.slice(1), ndvi],
      newAlert: {
        id: `AL-${3200 + state.alerts.length + 1}`,
        plotId: plot.id,
        plotName: plot.name,
        when: baseDate,
        severity,
        sent: true,
        summary: `Queda adicional de NDVI para ${ndvi.toFixed(2)}. Revisar o talhao com urgencia.`
      }
    };
  }

  if (plot.status === "yellow") {
    const ndvi = Math.max(0.45, plot.ndvi - 0.04);
    return {
      ndvi,
      delta: -0.04,
      status: ndvi < 0.52 ? "red" : "yellow",
      lastScan: baseDate,
      affectedArea: ndvi < 0.52 ? "16 ha" : "12 ha",
      issue: ndvi < 0.52
        ? "A area em observacao piorou e cruzou o limiar de alerta alto."
        : "Persistencia de sinal amarelo no setor sudoeste.",
      history: [...plot.history.slice(1), ndvi],
      newAlert: {
        id: `AL-${3200 + state.alerts.length + 1}`,
        plotId: plot.id,
        plotName: plot.name,
        when: baseDate,
        severity: ndvi < 0.52 ? "Alta" : "Media",
        sent: true,
        summary: ndvi < 0.52
          ? `Area em degradacao atingiu NDVI ${ndvi.toFixed(2)} e virou alerta alto.`
          : `Persistencia de anomalia com NDVI ${ndvi.toFixed(2)} no mesmo setor.`
      }
    };
  }

  const ndvi = Math.min(0.87, plot.ndvi + 0.02);
  return {
    ndvi,
    delta: 0.02,
    status: "green",
    lastScan: baseDate,
    affectedArea: "0 ha",
    issue: "Vigor consistente e sem sinais de estresse acima do limiar.",
    history: [...plot.history.slice(1), ndvi],
    newAlert: null
  };
}

function getPlot(plotId) {
  return state.plots.find((plot) => plot.id === plotId);
}

function statusLabel(status) {
  if (status === "green") return "Saudavel";
  if (status === "yellow") return "Atencao";
  return "Critico";
}

function statusClass(status) {
  if (status === "green") return "status-green";
  if (status === "yellow") return "status-yellow";
  return "status-red";
}

function severityFromStatus(status) {
  if (status === "green") return "Baixa";
  if (status === "yellow") return "Media";
  return "Alta";
}

function severityClass(severity) {
  if (severity === "Baixa") return "severity-low";
  if (severity === "Media") return "severity-medium";
  return "severity-high";
}

function severityGradient(severity) {
  if (severity === "Baixa") return "linear-gradient(180deg, #67f1c9, #7ed9ff)";
  if (severity === "Media") return "linear-gradient(180deg, #ffb55c, #ffe07a)";
  return "linear-gradient(180deg, #ff6b6b, #ff9865)";
}

function pushToast(title, message) {
  state.toast = { title, message };
  render();
  window.clearTimeout(pushToast.timeoutId);
  pushToast.timeoutId = window.setTimeout(() => {
    state.toast = null;
    render();
  }, 3200);
}

function renderToast() {
  if (!state.toast) return `<div class="toast" aria-hidden="true"></div>`;
  return `
    <div class="toast visible" role="status" aria-live="polite">
      <strong>${state.toast.title}</strong>
      <span>${state.toast.message}</span>
    </div>
  `;
}

function iconLeaf() {
  return `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 13C5 7.477 9.477 3 15 3H19V7C19 12.523 14.523 17 9 17H5V13Z" fill="currentColor" opacity="0.92"></path>
      <path d="M7 21C7.667 17 9.667 13.667 13 11" stroke="#041219" stroke-width="1.8" stroke-linecap="round"></path>
    </svg>
  `;
}

function iconGrid() {
  return `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="6" height="6" rx="1.6" stroke="currentColor" stroke-width="1.7"></rect>
      <rect x="14" y="4" width="6" height="6" rx="1.6" stroke="currentColor" stroke-width="1.7"></rect>
      <rect x="4" y="14" width="6" height="6" rx="1.6" stroke="currentColor" stroke-width="1.7"></rect>
      <rect x="14" y="14" width="6" height="6" rx="1.6" stroke="currentColor" stroke-width="1.7"></rect>
    </svg>
  `;
}

function iconPlus() {
  return `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 5V19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path>
      <path d="M5 12H19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path>
    </svg>
  `;
}

function iconMap() {
  return `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8 18L3 20V6L8 4L16 6L21 4V18L16 20L8 18Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"></path>
      <path d="M8 4V18" stroke="currentColor" stroke-width="1.7"></path>
      <path d="M16 6V20" stroke="currentColor" stroke-width="1.7"></path>
    </svg>
  `;
}

function iconBell() {
  return `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 9C6 5.686 8.686 3 12 3C15.314 3 18 5.686 18 9V13L20 16V17H4V16L6 13V9Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"></path>
      <path d="M10 20C10.5 20.667 11.167 21 12 21C12.833 21 13.5 20.667 14 20" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"></path>
    </svg>
  `;
}
