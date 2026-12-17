// pagina.ts — trilingual stock page (EN default, PT, ES). Hero is a
// barcode scanner; the prioritised task queue lives in a right rail.
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.

export const DICIONARIOS = {
  en: {
    title: "Stock Assistant",
    subtitle: "Repetitive stock work, automated: reorder points, cycle counts and overstock trims in one prioritised queue.",
    scanner: "Barcode scanner · local only",
    scanHint: "Pick an item below — the scanner reads its shelf label.",
    scanned: "Scanned",
    items: "Stock items",
    queue: "Task queue",
    queueHint: "Highest priority first. Work it top to bottom.",
    noTasks: "No tasks: stock is in shape.",
    totalUnits: "Units on hand",
    totalValue: "Stock value",
    reorderCost: "Reorder cost (est.)",
    countsDue: "Counts due",
    onHand: "On hand",
    reorderPoint: "Reorder point",
    maxStock: "Max",
    cover: "Cover",
    days: "days",
    order: "Order",
    excess: "Excess",
    location: "Shelf",
    lastCount: "Last count",
    daysAgo: "days ago",
    status_out: "Out of stock", status_low: "Low", status_over: "Overstock", status_ok: "OK",
    task_reorder: "Reorder", task_cycle: "Cycle-count", task_trim: "Trim overstock",
    priority: "priority",
    loadDemo: "Reload demo items",
    planTitle: "Plan your own item",
    planHint: "Type the numbers from your shelf; nothing leaves this machine.",
    fSku: "SKU", fName: "Name", fOnHand: "On hand", fMin: "Min stock", fMax: "Max stock",
    fDaily: "Daily use", fLead: "Lead days", fCost: "Unit cost", fLocation: "Shelf",
    fLastCount: "Days since count",
    plan: "Plan item",
    result: "Result",
    error: "Could not plan. Check the values and try again.",
    loading: "Loading demo items…",
    limits: "Honest limits: this assistant only reasons over numbers you provide. It connects to no ERP, barcode scanner or supplier, places no orders, and the demo items are fictional — check the shelf physically before acting.",
    footer: "ARA 1213 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Assistente de Estoque",
    subtitle: "Trabalho repetitivo de estoque, automatizado: pontos de reposição, contagens cíclicas e cortes de excesso numa fila priorizada.",
    scanner: "Scanner de códigos de barras · só local",
    scanHint: "Escolha um item abaixo — o scanner lê a etiqueta da prateleira.",
    scanned: "Lido",
    items: "Itens em estoque",
    queue: "Fila de tarefas",
    queueHint: "Maior prioridade primeiro. Trabalhe de cima para baixo.",
    noTasks: "Sem tarefas: estoque em ordem.",
    totalUnits: "Unidades em estoque",
    totalValue: "Valor em estoque",
    reorderCost: "Custo de reposição (est.)",
    countsDue: "Contagens vencidas",
    onHand: "Em estoque",
    reorderPoint: "Ponto de reposição",
    maxStock: "Máximo",
    cover: "Cobertura",
    days: "dias",
    order: "Pedir",
    excess: "Excesso",
    location: "Prateleira",
    lastCount: "Última contagem",
    daysAgo: "dias atrás",
    status_out: "Zerado", status_low: "Baixo", status_over: "Excesso", status_ok: "OK",
    task_reorder: "Repor", task_cycle: "Contagem cíclica", task_trim: "Reduzir excesso",
    priority: "prioridade",
    loadDemo: "Recarregar itens da demo",
    planTitle: "Planeje seu próprio item",
    planHint: "Digite os números da sua prateleira; nada sai desta máquina.",
    fSku: "SKU", fName: "Nome", fOnHand: "Em estoque", fMin: "Estoque mínimo", fMax: "Estoque máximo",
    fDaily: "Uso diário", fLead: "Prazo (dias)", fCost: "Custo unitário", fLocation: "Prateleira",
    fLastCount: "Dias desde a contagem",
    plan: "Planejar item",
    result: "Resultado",
    error: "Não foi possível planejar. Confira os valores e tente de novo.",
    loading: "Carregando itens da demo…",
    limits: "Limites honestos: este assistente só raciocina sobre números que você fornece. Não conecta nenhum ERP, scanner de códigos ou fornecedor, não faz pedidos, e os itens da demo são fictícios — confira a prateleira fisicamente antes de agir.",
    footer: "ARA 1213 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Asistente de Inventario",
    subtitle: "Trabajo repetitivo de inventario, automatizado: puntos de reposición, conteos cíclicos y recortes de exceso en una cola priorizada.",
    scanner: "Escáner de códigos de barras · solo local",
    scanHint: "Elige un artículo abajo: el escáner lee su etiqueta de estante.",
    scanned: "Leído",
    items: "Artículos en stock",
    queue: "Cola de tareas",
    queueHint: "Mayor prioridad primero. Trabaja de arriba abajo.",
    noTasks: "Sin tareas: el stock está en orden.",
    totalUnits: "Unidades en stock",
    totalValue: "Valor en stock",
    reorderCost: "Costo de reposición (est.)",
    countsDue: "Conteos vencidos",
    onHand: "En stock",
    reorderPoint: "Punto de reposición",
    maxStock: "Máximo",
    cover: "Cobertura",
    days: "días",
    order: "Pedir",
    excess: "Exceso",
    location: "Estante",
    lastCount: "Último conteo",
    daysAgo: "días atrás",
    status_out: "Sin stock", status_low: "Bajo", status_over: "Exceso", status_ok: "OK",
    task_reorder: "Reponer", task_cycle: "Conteo cíclico", task_trim: "Reducir exceso",
    priority: "prioridad",
    loadDemo: "Recargar artículos de la demo",
    planTitle: "Planifica tu propio artículo",
    planHint: "Escribe los números de tu estante; nada sale de esta máquina.",
    fSku: "SKU", fName: "Nombre", fOnHand: "En stock", fMin: "Stock mínimo", fMax: "Stock máximo",
    fDaily: "Uso diario", fLead: "Plazo (días)", fCost: "Costo unitario", fLocation: "Estante",
    fLastCount: "Días desde el conteo",
    plan: "Planificar artículo",
    result: "Resultado",
    error: "No se pudo planificar. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando artículos de la demo…",
    limits: "Límites honestos: este asistente solo razona sobre números que tú proporcionas. No conecta ningún ERP, escáner de códigos ni proveedor, no hace pedidos, y los artículos de la demo son ficticios: verifica físicamente el estante antes de actuar.",
    footer: "ARA 1213 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1213 · Stock Assistant</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#ecfccb;
    background:radial-gradient(900px 480px at 85% -10%,#2a3d14 0,transparent 60%),
               radial-gradient(700px 500px at -10% 55%,#16240c 0,transparent 55%),#0b1007;min-height:100vh}
  .wrap{max-width:1220px;margin:0 auto;padding:26px 18px 40px}
  header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;justify-content:space-between}
  .brand{display:flex;gap:14px;align-items:center;min-width:min(100%,320px)}
  .mark{flex:0 0 auto;width:62px;height:62px;border-radius:16px;display:grid;place-items:center;
    background:linear-gradient(145deg,rgba(163,230,53,.28),rgba(163,230,53,.05));
    border:1px solid rgba(163,230,53,.55);box-shadow:0 0 26px rgba(163,230,53,.25)}
  .bars{display:flex;gap:2.5px;align-items:stretch;height:34px}
  .bars i{display:block;background:#a3e635;border-radius:1px}
  h1{font-size:clamp(26px,4.4vw,40px);margin:0;line-height:1.05}
  h1 .num{color:#a3e635}
  .sub{color:#b7cf9e;margin:6px 0 0;max-width:640px;line-height:1.45}
  .langs{display:flex;gap:4px;padding:4px;border-radius:999px;background:rgba(255,255,255,.05);
    border:1px solid rgba(163,230,53,.3);backdrop-filter:blur(8px)}
  .langs button{border:0;background:transparent;color:#b7cf9e;font:inherit;font-weight:700;
    padding:7px 16px;border-radius:999px;cursor:pointer}
  .langs button.on{background:#a3e635;color:#16240c;box-shadow:0 0 16px rgba(163,230,53,.5)}
  .layout{display:grid;grid-template-columns:minmax(0,1fr) 350px;gap:18px;margin-top:22px;align-items:start}
  @media (max-width:900px){.layout{grid-template-columns:minmax(0,1fr)}}
  .glass{background:rgba(24,36,16,.62);border:1px solid rgba(163,230,53,.22);border-radius:20px;
    padding:18px;backdrop-filter:blur(10px);box-shadow:0 14px 34px rgba(0,0,0,.35)}
  .scanner{position:relative;overflow:hidden}
  .pill{display:inline-block;padding:4px 12px;border-radius:999px;font-size:12px;font-weight:700;
    letter-spacing:.06em;text-transform:uppercase;color:#16240c;background:#a3e635}
  .scanbox{position:relative;margin-top:14px;background:#f4f9e8;border-radius:14px;padding:22px 18px 14px;overflow:hidden}
  .scanbars{display:flex;gap:3px;align-items:stretch;height:104px;justify-content:center}
  .scanbars i{display:block;background:#141c0d;border-radius:1px}
  .laser{position:absolute;left:4%;right:4%;height:3px;border-radius:2px;background:#f43f5e;
    box-shadow:0 0 14px #f43f5e,0 0 34px rgba(244,63,94,.7);animation:sweep 2.6s ease-in-out infinite alternate}
  @keyframes sweep{from{top:16%}to{top:78%}}
  .scansku{text-align:center;color:#26351c;font-weight:800;letter-spacing:.35em;margin-top:10px;font-size:15px}
  .scanmeta{display:flex;flex-wrap:wrap;gap:10px 22px;margin-top:14px;color:#cfe6b4}
  .scanmeta b{color:#ecfccb;font-size:22px}
  .hint{color:#9db98a;font-size:13.5px;margin:10px 0 0}
  .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-top:18px}
  .stat{background:rgba(24,36,16,.62);border:1px solid rgba(163,230,53,.2);border-radius:16px;padding:14px}
  .stat .v{font-size:30px;font-weight:800;color:#a3e635;line-height:1.1;overflow-wrap:anywhere}
  .stat .k{color:#9db98a;font-size:12.5px;text-transform:uppercase;letter-spacing:.05em;margin-top:4px}
  h2{margin:0 0 4px;font-size:20px}
  .items{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:12px;margin-top:14px}
  .item{text-align:left;font:inherit;color:inherit;cursor:pointer;background:rgba(255,255,255,.04);
    border:1px solid rgba(163,230,53,.18);border-radius:16px;padding:14px;width:100%}
  .item:hover,.item.sel{border-color:#a3e635;box-shadow:0 0 0 1px #a3e635,0 8px 22px rgba(0,0,0,.3)}
  .item .sku{color:#9db98a;font-size:12px;letter-spacing:.12em;font-weight:700}
  .item .name{font-weight:750;margin:2px 0 8px;overflow-wrap:anywhere}
  .item .big{font-size:34px;font-weight:850;line-height:1}
  .item .meta{color:#b7cf9e;font-size:13px;margin-top:8px;line-height:1.55}
  .tag{display:inline-block;padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:800;
    text-transform:uppercase;letter-spacing:.05em}
  .tag.out{background:#f87171;color:#2a0a0a}.tag.low{background:#facc15;color:#2a2003}
  .tag.over{background:#38bdf8;color:#04222f}.tag.ok{background:#a3e635;color:#16240c}
  .meter{height:8px;border-radius:99px;background:rgba(255,255,255,.1);margin-top:10px;position:relative}
  .meter i{position:absolute;inset:0 auto 0 0;border-radius:99px;background:linear-gradient(90deg,#65a30d,#a3e635)}
  aside.queue{position:sticky;top:18px}
  @media (max-width:900px){aside.queue{position:static}}
  .task{display:flex;gap:12px;padding:13px 0;border-bottom:1px dashed rgba(163,230,53,.2)}
  .task:last-child{border-bottom:0}
  .rank{flex:0 0 auto;width:34px;height:34px;border-radius:11px;display:grid;place-items:center;
    font-weight:850;background:rgba(163,230,53,.16);color:#a3e635;border:1px solid rgba(163,230,53,.4)}
  .task .what{font-weight:750;overflow-wrap:anywhere}
  .task .det{color:#b7cf9e;font-size:13px;line-height:1.5;overflow-wrap:anywhere}
  .btn{border:0;font:inherit;font-weight:800;cursor:pointer;border-radius:999px;padding:11px 20px;
    background:#a3e635;color:#16240c;box-shadow:0 0 18px rgba(163,230,53,.35)}
  .btn.ghost{background:transparent;color:#a3e635;border:1px solid rgba(163,230,53,.55);box-shadow:none}
  form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:12px;margin-top:14px}
  label{display:flex;flex-direction:column;gap:5px;font-size:13px;color:#b7cf9e;font-weight:650}
  input{font:inherit;color:#ecfccb;background:rgba(0,0,0,.35);border:1px solid rgba(163,230,53,.3);
    border-radius:11px;padding:10px 12px;width:100%}
  .row{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:16px}
  #result{white-space:pre-wrap;overflow-wrap:anywhere;color:#d9f2c0;line-height:1.6;margin:0}
  .limits{color:#9db98a;line-height:1.6;margin-top:18px}
  footer{color:#7d9b6a;font-size:13px;margin-top:10px}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div class="brand">
      <div class="mark" aria-hidden="true"><div class="bars" id="markBars"></div></div>
      <div>
        <h1><span class="num">ARA 1213</span> · <span data-i18n="title"></span></h1>
        <p class="sub" data-i18n="subtitle"></p>
      </div>
    </div>
    <nav class="langs" aria-label="Language">
      <button type="button" data-lang="en">EN</button>
      <button type="button" data-lang="pt">PT</button>
      <button type="button" data-lang="es">ES</button>
    </nav>
  </header>

  <div class="layout">
    <main>
      <section class="glass scanner">
        <span class="pill" data-i18n="scanner"></span>
        <div class="scanbox">
          <div class="scanbars" id="scanBars"></div>
          <div class="laser" aria-hidden="true"></div>
          <div class="scansku" id="scanSku">—</div>
        </div>
        <div class="scanmeta" id="scanMeta"></div>
        <p class="hint" data-i18n="scanHint"></p>
      </section>

      <section class="stats" id="stats"></section>

      <section class="glass" style="margin-top:18px">
        <h2 data-i18n="items"></h2>
        <div class="items" id="items"><p class="hint" data-i18n="loading"></p></div>
        <div class="row"><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></div>
      </section>

      <section class="glass" style="margin-top:18px">
        <h2 data-i18n="planTitle"></h2>
        <p class="hint" data-i18n="planHint"></p>
        <form id="planForm">
          <label><span data-i18n="fSku"></span><input name="sku" value="SKU-100" required></label>
          <label><span data-i18n="fName"></span><input name="name" value="Notebook A5" required></label>
          <label><span data-i18n="fOnHand"></span><input name="onHand" type="number" min="0" step="1" value="6" required></label>
          <label><span data-i18n="fMin"></span><input name="minStock" type="number" min="0" step="1" value="15" required></label>
          <label><span data-i18n="fMax"></span><input name="maxStock" type="number" min="1" step="1" value="80" required></label>
          <label><span data-i18n="fDaily"></span><input name="dailyUse" type="number" min="0" step="0.1" value="2" required></label>
          <label><span data-i18n="fLead"></span><input name="leadDays" type="number" min="0" step="1" value="5" required></label>
          <label><span data-i18n="fCost"></span><input name="unitCost" type="number" min="0" step="0.01" value="4.5" required></label>
          <label><span data-i18n="fLocation"></span><input name="location" value="D-02"></label>
          <label><span data-i18n="fLastCount"></span><input name="lastCountDays" type="number" min="0" step="1" value="40" required></label>
        </form>
        <div class="row">
          <button class="btn" id="planBtn" type="button" data-i18n="plan"></button>
        </div>
        <h2 style="margin-top:16px" data-i18n="result"></h2>
        <p id="result">—</p>
      </section>

      <p class="limits" data-i18n="limits"></p>
      <footer data-i18n="footer"></footer>
    </main>

    <aside class="glass queue">
      <h2 data-i18n="queue"></h2>
      <p class="hint" data-i18n="queueHint"></p>
      <div id="tasks"></div>
    </aside>
  </div>
</div>

<script id="i18n-data" type="application/json">${i18n}</script>
<script>
const I18N = JSON.parse(document.getElementById("i18n-data").textContent);
let lang = localStorage.getItem("ara1213-lang") || "en";
if (!I18N[lang]) lang = "en";
let plan = null, selected = null;
const t = (k) => I18N[lang][k] || k;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const money = (v) => v.toFixed(2);

function barcode(el, seed, count) {
  el.innerHTML = "";
  let h = 7;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  for (let i = 0; i < count; i++) {
    h = (h * 1103515245 + 12345) >>> 0;
    const bar = document.createElement("i");
    bar.style.width = (1 + (h % 4)) + "px";
    if (h % 5 === 0) bar.style.opacity = "0.25";
    el.appendChild(bar);
  }
}
barcode(document.getElementById("markBars"), "ARA1213", 14);

function statusTag(st) { return '<span class="tag ' + st + '">' + esc(t("status_" + st)) + "</span>"; }
function taskLabel(type) {
  return t(type === "reorder" ? "task_reorder" : type === "cycle-count" ? "task_cycle" : "task_trim");
}

function render() {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1213 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-lang]").forEach((b) =>
    b.classList.toggle("on", b.dataset.lang === lang));
  if (!plan) return;
  const s = plan.summary;
  const stats = [
    [s.totalUnits, t("totalUnits")], [money(s.totalValue), t("totalValue")],
    [money(s.reorderCost), t("reorderCost")], [s.countsDue, t("countsDue")],
  ];
  document.getElementById("stats").innerHTML = stats.map(([v, k]) =>
    '<div class="stat"><div class="v">' + esc(v) + '</div><div class="k">' + esc(k) + "</div></div>").join("");
  document.getElementById("items").innerHTML = plan.items.map((i) => {
    const pct = Math.min(100, Math.round((i.onHand / Math.max(i.maxStock, 1)) * 100));
    return '<button type="button" class="item' + (selected === i.sku ? " sel" : "") +
      '" data-sku="' + esc(i.sku) + '">' +
      '<div class="sku">' + esc(i.sku) + (i.location ? " · " + esc(i.location) : "") + "</div>" +
      '<div class="name">' + esc(i.name) + "</div>" +
      '<div class="big">' + i.onHand + "</div>" + statusTag(i.status) +
      '<div class="meter"><i style="width:' + pct + '%"></i></div>' +
      '<div class="meta">' + esc(t("reorderPoint")) + ": " + i.reorderPoint +
      " · " + esc(t("maxStock")) + ": " + i.maxStock +
      "<br>" + esc(t("cover")) + ": " + (i.daysOfCover === null ? "—" : i.daysOfCover + " " + t("days")) +
      (i.suggestedOrder ? "<br>" + esc(t("order")) + ": <b>" + i.suggestedOrder + "</b>" : "") +
      (i.excessUnits ? "<br>" + esc(t("excess")) + ": <b>" + i.excessUnits + "</b>" : "") +
      "<br>" + esc(t("lastCount")) + ": " + i.lastCountDays + " " + esc(t("daysAgo")) +
      "</div></button>";
  }).join("");
  document.querySelectorAll(".item").forEach((el) =>
    el.addEventListener("click", () => { selected = el.dataset.sku; render(); }));
  const item = plan.items.find((i) => i.sku === selected) || plan.items[0];
  if (item) {
    selected = item.sku;
    barcode(document.getElementById("scanBars"), item.sku + item.name, 46);
    document.getElementById("scanSku").textContent = item.sku;
    document.getElementById("scanMeta").innerHTML =
      "<span>" + esc(t("scanned")) + ": <b>" + esc(item.name) + "</b></span>" +
      "<span>" + esc(t("onHand")) + ": <b>" + item.onHand + "</b></span>" +
      "<span>" + esc(t("reorderPoint")) + ": <b>" + item.reorderPoint + "</b></span>" +
      (item.location ? "<span>" + esc(t("location")) + ": <b>" + esc(item.location) + "</b></span>" : "") +
      statusTag(item.status);
  }
  document.getElementById("tasks").innerHTML = plan.tasks.length
    ? plan.tasks.map((task, n) =>
        '<div class="task"><div class="rank">' + (n + 1) + "</div><div>" +
        '<div class="what">' + esc(taskLabel(task.type)) + " · " + esc(task.sku) + " ×" + task.quantity + "</div>" +
        '<div class="det">' + esc(task.name) + (task.location ? " · " + esc(task.location) : "") +
        "<br>" + esc(t("priority")) + " " + task.priority +
        (task.estimatedCost ? " · " + money(task.estimatedCost) : "") +
        "</div></div></div>").join("")
    : '<p class="hint">' + esc(t("noTasks")) + "</p>";
}

async function loadDemo() {
  const r = await fetch("/api/demo");
  plan = await r.json();
  selected = plan.items[0] && plan.items[0].sku;
  render();
}
document.querySelectorAll("[data-lang]").forEach((b) =>
  b.addEventListener("click", () => {
    lang = b.dataset.lang;
    localStorage.setItem("ara1213-lang", lang);
    render();
  }));
document.getElementById("reload").addEventListener("click", loadDemo);
document.getElementById("planBtn").addEventListener("click", async () => {
  const fd = new FormData(document.getElementById("planForm"));
  const item = {
    sku: fd.get("sku"), name: fd.get("name"), location: fd.get("location"),
    onHand: Number(fd.get("onHand")), minStock: Number(fd.get("minStock")),
    maxStock: Number(fd.get("maxStock")), dailyUse: Number(fd.get("dailyUse")),
    leadDays: Number(fd.get("leadDays")), unitCost: Number(fd.get("unitCost")),
    lastCountDays: Number(fd.get("lastCountDays")),
  };
  const out = document.getElementById("result");
  try {
    const r = await fetch("/api/plan", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ items: [item] }),
    });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || "error");
    const i = d.items[0];
    out.textContent = i.sku + " " + i.name + " — " + t("status_" + i.status) +
      " · " + t("onHand") + " " + i.onHand + " · " + t("reorderPoint") + " " + i.reorderPoint +
      " · " + t("cover") + " " + (i.daysOfCover === null ? "—" : i.daysOfCover + " " + t("days")) +
      (i.suggestedOrder ? " · " + t("order") + " " + i.suggestedOrder : "") +
      (d.tasks.length ? "\\n" + d.tasks.map((x) => taskLabel(x.type) + " ×" + x.quantity +
        " (" + t("priority") + " " + x.priority + ")").join("\\n") : "\\n" + t("noTasks"));
  } catch (e) { out.textContent = t("error"); }
});
render();
loadDemo();
</script>
</body>
</html>
`;
}
