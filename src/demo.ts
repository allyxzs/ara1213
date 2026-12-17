// demo.ts — deterministic offline demo: 5 fictional items, fixed date
// (one out of stock, one low, one overstock, overdue cycle counts),
// plus the trilingual text report used by the CLI.
import { planejar } from "./estoque.ts";
import type { ItemEntrada, Plano } from "./estoque.ts";

export const DATA_REFERENCIA = "2026-12-17";
export type Lang = "en" | "pt" | "es";

export const ITENS_DEMO: ItemEntrada[] = [
  { sku: "SKU-001", name: "Coffee beans 1 kg", onHand: 0, minStock: 10, maxStock: 60, dailyUse: 4, leadDays: 5, unitCost: 18.5, location: "A-01", lastCountDays: 12 },
  { sku: "SKU-002", name: "Recycled A4 paper", onHand: 18, minStock: 20, maxStock: 120, dailyUse: 3, leadDays: 4, unitCost: 6.2, location: "A-02", lastCountDays: 45 },
  { sku: "SKU-003", name: "USB-C cables", onHand: 340, minStock: 40, maxStock: 200, dailyUse: 5, leadDays: 7, unitCost: 3.4, location: "B-03", lastCountDays: 8 },
  { sku: "SKU-004", name: "Hand soap refill", onHand: 85, minStock: 30, maxStock: 150, dailyUse: 2.5, leadDays: 6, unitCost: 4.8, location: "C-01", lastCountDays: 62 },
  { sku: "SKU-005", name: "AA batteries (pack)", onHand: 42, minStock: 25, maxStock: 90, dailyUse: 6, leadDays: 3, unitCost: 2.9, location: "B-01", lastCountDays: 20 },
];

export function executarDemo(): Plano {
  return planejar(ITENS_DEMO, DATA_REFERENCIA);
}

const L = {
  en: { title: "ARA 1213 Stock Assistant", demo: "demo (fictional items)", plan: "plan",
    items: "Items", units: "Units on hand", value: "Stock value",
    queue: "Task queue (priority order)", noTasks: "No tasks: stock is in shape.",
    reorder: "REORDER", count: "CYCLE-COUNT", trim: "TRIM-OVERSTOCK",
    onHand: "on hand", point: "reorder point", cover: "cover", days: "d",
    order: "order", cost: "est. cost", excess: "excess",
    note: ["Note: numbers you provide (fictional in the demo). No ERP,",
      "scanner or supplier is connected, no order is placed —",
      "check the shelf physically before acting."] },
  pt: { title: "ARA 1213 Assistente de Estoque", demo: "demo (itens fictícios)", plan: "plano",
    items: "Itens", units: "Unidades em estoque", value: "Valor em estoque",
    queue: "Fila de tarefas (ordem de prioridade)", noTasks: "Sem tarefas: estoque em ordem.",
    reorder: "REPÔR", count: "CONTAGEM CÍCLICA", trim: "REDUZIR EXCESSO",
    onHand: "em estoque", point: "ponto de reposição", cover: "cobertura", days: "d",
    order: "pedir", cost: "custo est.", excess: "excesso",
    note: ["Nota: números que você fornece (fictícios na demo). Nenhum ERP,",
      "scanner ou fornecedor é conectado, nenhum pedido é feito —",
      "confira a prateleira fisicamente antes de agir."] },
  es: { title: "ARA 1213 Asistente de Inventario", demo: "demo (artículos ficticios)", plan: "plan",
    items: "Artículos", units: "Unidades en stock", value: "Valor en stock",
    queue: "Cola de tareas (orden de prioridad)", noTasks: "Sin tareas: el stock está en orden.",
    reorder: "REPONER", count: "CONTEO CÍCLICO", trim: "REDUCIR EXCESO",
    onHand: "en stock", point: "punto de reposición", cover: "cobertura", days: "d",
    order: "pedir", cost: "costo est.", excess: "exceso",
    note: ["Nota: números que tú proporcionas (ficticios en la demo). No se",
      "conecta ningún ERP, escáner ni proveedor, no se hace ningún",
      "pedido: verifica físicamente el estante antes de actuar."] },
} as const;

export function relatorio(p: Plano, lang: Lang = "en", titulo?: string): string {
  const t = L[lang];
  const s = p.summary;
  const label = { "reorder": t.reorder, "cycle-count": t.count, "trim-overstock": t.trim } as const;
  const lines = [
    `${t.title} — ${titulo ?? t.demo} (${s.referenceDate})`,
    `${t.items}: ${s.itemCount} · ${t.units}: ${s.totalUnits} · ${t.value}: ${s.totalValue.toFixed(2)}`,
    `out ${s.statusCounts.out} · low ${s.statusCounts.low} · over ${s.statusCounts.over} · ok ${s.statusCounts.ok}`,
    "",
    ...p.items.map((i) =>
      `  ${i.sku.padEnd(8)} ${i.name.padEnd(22)} ${i.status.padEnd(5)} ${t.onHand} ${String(i.onHand).padStart(4)}` +
      `  ${t.point} ${String(i.reorderPoint).padStart(3)}  ${t.cover} ${i.daysOfCover === null ? "—" : i.daysOfCover + t.days}` +
      (i.suggestedOrder ? `  ${t.order} ${i.suggestedOrder}` : "") +
      (i.excessUnits ? `  ${t.excess} ${i.excessUnits}` : "") +
      (i.location ? `  @${i.location}` : "")),
    "",
    `${t.queue}: ${s.taskCount}`,
    ...(p.tasks.length
      ? p.tasks.map((task, n) =>
          `  ${n + 1}. [${label[task.type]} p${task.priority}] ${task.sku} ${task.name}` +
          ` ×${task.quantity}` + (task.estimatedCost ? ` · ${t.cost} ${task.estimatedCost.toFixed(2)}` : "") +
          (task.location ? ` @${task.location}` : ""))
      : [`  ${t.noTasks}`]),
    "",
    ...t.note,
  ];
  return lines.join("\n") + "\n";
}
