// estoque.ts — core of ARA 1213 Stock Assistant (Assistente de Estoque).
// Pure, local, deterministic: turns item numbers you provide into a
// prioritised task queue (reorder / cycle-count / trim-overstock).
// It connects to no ERP, scanner or supplier and places no orders.

export class ErroEstoque extends Error {}

export type Status = "out" | "low" | "over" | "ok";
export type TipoTarefa = "reorder" | "cycle-count" | "trim-overstock";

export interface ItemEntrada {
  sku: string;
  name: string;
  onHand: number;
  minStock: number;
  maxStock: number;
  dailyUse: number;
  leadDays: number;
  unitCost?: number;
  location?: string;
  lastCountDays?: number;
}

export interface ItemAnalisado {
  sku: string;
  name: string;
  location: string;
  onHand: number;
  minStock: number;
  maxStock: number;
  dailyUse: number;
  leadDays: number;
  unitCost: number;
  lastCountDays: number;
  reorderPoint: number;
  status: Status;
  suggestedOrder: number;
  daysOfCover: number | null;
  stockValue: number;
  excessUnits: number;
  excessValue: number;
}

export interface Tarefa {
  type: TipoTarefa;
  sku: string;
  name: string;
  location: string;
  priority: number;
  quantity: number;
  estimatedCost: number;
  detail: string;
}

export interface Plano {
  summary: {
    referenceDate: string;
    itemCount: number;
    totalUnits: number;
    totalValue: number;
    statusCounts: Record<Status, number>;
    taskCount: number;
    taskCounts: Record<TipoTarefa, number>;
    reorderUnits: number;
    reorderCost: number;
    excessUnits: number;
    excessValue: number;
    countsDue: number;
  };
  items: ItemAnalisado[];
  tasks: Tarefa[];
}

const round2 = (v: number) => Math.round(v * 100) / 100;
const round1 = (v: number) => Math.round(v * 10) / 10;

function num(raw: Record<string, unknown>, key: string, sku: string,
             opts: { min?: number; integer?: boolean; fallback?: number } = {}): number {
  const v = raw[key] === undefined ? opts.fallback : raw[key];
  if (typeof v !== "number" || !Number.isFinite(v))
    throw new ErroEstoque(`item ${sku}: ${key} must be a number`);
  if (opts.integer && !Number.isInteger(v))
    throw new ErroEstoque(`item ${sku}: ${key} must be an integer`);
  if (opts.min !== undefined && v < opts.min)
    throw new ErroEstoque(`item ${sku}: ${key} must be >= ${opts.min}`);
  return v;
}

export function validarItens(input: unknown): ItemEntrada[] {
  const lista: unknown = Array.isArray(input)
    ? input
    : (input as { items?: unknown } | null)?.items;
  if (!Array.isArray(lista) || lista.length === 0)
    throw new ErroEstoque("input must be a non-empty array of items or {\"items\":[...]}");
  const seen = new Set<string>();
  return lista.map((raw, i) => {
    if (typeof raw !== "object" || raw === null)
      throw new ErroEstoque(`item ${i}: must be an object`);
    const r = raw as Record<string, unknown>;
    const sku = typeof r.sku === "string" ? r.sku.trim() : "";
    if (!sku) throw new ErroEstoque(`item ${i}: sku is required`);
    if (seen.has(sku)) throw new ErroEstoque(`duplicate sku: ${sku}`);
    seen.add(sku);
    const name = typeof r.name === "string" && r.name.trim() ? r.name.trim() : sku;
    const item: ItemEntrada = {
      sku,
      name,
      onHand: num(r, "onHand", sku, { min: 0, integer: true }),
      minStock: num(r, "minStock", sku, { min: 0, integer: true }),
      maxStock: num(r, "maxStock", sku, { min: 1, integer: true }),
      dailyUse: num(r, "dailyUse", sku, { min: 0 }),
      leadDays: num(r, "leadDays", sku, { min: 0 }),
      unitCost: num(r, "unitCost", sku, { min: 0, fallback: 0 }),
      location: typeof r.location === "string" ? r.location.trim() : "",
      lastCountDays: num(r, "lastCountDays", sku, { min: 0, integer: true, fallback: 0 }),
    };
    if (item.maxStock < item.minStock)
      throw new ErroEstoque(`item ${sku}: maxStock must be >= minStock`);
    return item;
  });
}

export function analisarItem(item: ItemEntrada): ItemAnalisado {
  const reorderPoint = Math.max(item.minStock, Math.ceil(item.dailyUse * item.leadDays * 1.25));
  const status: Status =
    item.onHand === 0 ? "out"
    : item.onHand <= reorderPoint ? "low"
    : item.onHand > item.maxStock ? "over"
    : "ok";
  const unitCost = item.unitCost ?? 0;
  const excessUnits = Math.max(0, item.onHand - item.maxStock);
  return {
    sku: item.sku,
    name: item.name,
    location: item.location ?? "",
    onHand: item.onHand,
    minStock: item.minStock,
    maxStock: item.maxStock,
    dailyUse: item.dailyUse,
    leadDays: item.leadDays,
    unitCost,
    lastCountDays: item.lastCountDays ?? 0,
    reorderPoint,
    status,
    suggestedOrder: status === "out" || status === "low"
      ? Math.max(0, item.maxStock - item.onHand) : 0,
    daysOfCover: item.dailyUse > 0 ? round1(item.onHand / item.dailyUse) : null,
    stockValue: round2(item.onHand * unitCost),
    excessUnits,
    excessValue: round2(excessUnits * unitCost),
  };
}

export function gerarTarefas(items: ItemAnalisado[]): Tarefa[] {
  const tasks: Tarefa[] = [];
  for (const it of items) {
    if (it.status === "out" || it.status === "low") {
      const urgent = it.daysOfCover !== null && it.daysOfCover <= it.leadDays;
      tasks.push({
        type: "reorder", sku: it.sku, name: it.name, location: it.location,
        priority: it.status === "out" ? 100 : urgent ? 80 : 65,
        quantity: it.suggestedOrder,
        estimatedCost: round2(it.suggestedOrder * it.unitCost),
        detail: it.status === "out"
          ? `out of stock; reorder point ${it.reorderPoint}`
          : `on hand ${it.onHand} <= reorder point ${it.reorderPoint}; cover ${it.daysOfCover ?? "—"}d vs lead ${it.leadDays}d`,
      });
    }
    if (it.lastCountDays >= 30) {
      tasks.push({
        type: "cycle-count", sku: it.sku, name: it.name, location: it.location,
        priority: 40 + Math.min(30, Math.floor((it.lastCountDays - 30) / 3)),
        quantity: it.onHand, estimatedCost: 0,
        detail: `last counted ${it.lastCountDays} days ago (limit 30)`,
      });
    }
    if (it.status === "over") {
      tasks.push({
        type: "trim-overstock", sku: it.sku, name: it.name, location: it.location,
        priority: 50 + Math.min(20, Math.floor((it.excessUnits / it.maxStock) * 20)),
        quantity: it.excessUnits, estimatedCost: 0,
        detail: `${it.excessUnits} units above max ${it.maxStock} (${it.excessValue} tied up)`,
      });
    }
  }
  const order: Record<TipoTarefa, number> = { "reorder": 0, "trim-overstock": 1, "cycle-count": 2 };
  return tasks.sort((a, b) =>
    b.priority - a.priority || order[a.type] - order[b.type] || a.sku.localeCompare(b.sku));
}

export function planejar(input: unknown, referenceDate = "2026-12-17"): Plano {
  const items = validarItens(input).map(analisarItem);
  const tasks = gerarTarefas(items);
  const statusCounts: Record<Status, number> = { out: 0, low: 0, over: 0, ok: 0 };
  for (const it of items) statusCounts[it.status]++;
  const taskCounts: Record<TipoTarefa, number> =
    { "reorder": 0, "cycle-count": 0, "trim-overstock": 0 };
  for (const t of tasks) taskCounts[t.type]++;
  const reorders = tasks.filter((t) => t.type === "reorder");
  return {
    summary: {
      referenceDate,
      itemCount: items.length,
      totalUnits: items.reduce((s, i) => s + i.onHand, 0),
      totalValue: round2(items.reduce((s, i) => s + i.stockValue, 0)),
      statusCounts,
      taskCount: tasks.length,
      taskCounts,
      reorderUnits: reorders.reduce((s, t) => s + t.quantity, 0),
      reorderCost: round2(reorders.reduce((s, t) => s + t.estimatedCost, 0)),
      excessUnits: items.reduce((s, i) => s + i.excessUnits, 0),
      excessValue: round2(items.reduce((s, i) => s + i.excessValue, 0)),
      countsDue: taskCounts["cycle-count"],
    },
    items,
    tasks,
  };
}
