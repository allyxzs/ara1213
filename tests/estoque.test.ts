import { test } from "node:test";
import assert from "node:assert/strict";
import { analisarItem, planejar, ErroEstoque } from "../src/estoque.ts";
import { executarDemo, relatorio } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const base = { sku: "X1", name: "Widget", onHand: 50, minStock: 10, maxStock: 100,
  dailyUse: 2, leadDays: 5, unitCost: 3, location: "A-01", lastCountDays: 5 };

test("reorder point = max(minStock, ceil(dailyUse*leadDays*1.25))", () => {
  assert.equal(analisarItem(base).reorderPoint, 13); // ceil(2*5*1.25)=13 > 10
  assert.equal(analisarItem({ ...base, minStock: 30 }).reorderPoint, 30);
  assert.equal(analisarItem({ ...base, dailyUse: 0 }).reorderPoint, 10);
});

test("statuses: out / low / over / ok with suggested order and cover", () => {
  const out = analisarItem({ ...base, onHand: 0 });
  assert.equal(out.status, "out"); assert.equal(out.suggestedOrder, 100);
  assert.equal(out.daysOfCover, 0);
  const low = analisarItem({ ...base, onHand: 13 });
  assert.equal(low.status, "low"); assert.equal(low.suggestedOrder, 87);
  assert.equal(low.daysOfCover, 6.5);
  const over = analisarItem({ ...base, onHand: 140 });
  assert.equal(over.status, "over"); assert.equal(over.suggestedOrder, 0);
  assert.equal(over.excessUnits, 40); assert.equal(over.excessValue, 120);
  const ok = analisarItem(base);
  assert.equal(ok.status, "ok"); assert.equal(ok.stockValue, 150);
  assert.equal(analisarItem({ ...base, dailyUse: 0 }).daysOfCover, null);
});

test("demo: 5 fictional items, one out, one over, overdue counts", () => {
  const p = executarDemo();
  assert.equal(p.summary.referenceDate, "2026-12-17");
  assert.equal(p.summary.itemCount, 5);
  assert.deepEqual(p.summary.statusCounts, { out: 1, low: 1, over: 1, ok: 2 });
  assert.equal(p.summary.totalUnits, 485);
  assert.equal(p.summary.totalValue, 1797.4);
  assert.equal(p.summary.reorderUnits, 162);
  assert.equal(p.summary.reorderCost, 1742.4);
  assert.equal(p.summary.excessUnits, 140);
  assert.equal(p.summary.countsDue, 2);
  const bySku = Object.fromEntries(p.items.map((i) => [i.sku, i]));
  assert.equal(bySku["SKU-001"].reorderPoint, 25);
  assert.equal(bySku["SKU-001"].suggestedOrder, 60);
  assert.equal(bySku["SKU-002"].suggestedOrder, 102);
  assert.equal(bySku["SKU-003"].reorderPoint, 44);
});

test("task queue is priority-ordered with the three task types", () => {
  const p = executarDemo();
  assert.deepEqual(p.tasks.map((t) => [t.type, t.sku, t.priority]), [
    ["reorder", "SKU-001", 100],
    ["reorder", "SKU-002", 65],
    ["trim-overstock", "SKU-003", 64],
    ["cycle-count", "SKU-004", 50],
    ["cycle-count", "SKU-002", 45],
  ]);
  assert.equal(p.tasks[0].quantity, 60);
  assert.equal(p.tasks[0].estimatedCost, 1110);
  const prios = p.tasks.map((t) => t.priority);
  assert.deepEqual(prios, [...prios].sort((a, b) => b - a));
});

test("urgent low (cover <= lead) outranks plain low; count at exactly 30 is due", () => {
  const p = planejar([
    { ...base, sku: "U1", onHand: 8, dailyUse: 4, leadDays: 5, lastCountDays: 30 },
    { ...base, sku: "U2", onHand: 13, lastCountDays: 29 },
  ]);
  assert.equal(p.tasks[0].sku, "U1");
  assert.equal(p.tasks[0].priority, 80);
  assert.ok(p.tasks.some((t) => t.type === "cycle-count" && t.sku === "U1"));
  assert.ok(!p.tasks.some((t) => t.type === "cycle-count" && t.sku === "U2"));
});

test("validation rejects bad input", () => {
  assert.throws(() => planejar([]), ErroEstoque);
  assert.throws(() => planejar({ items: "nope" }), ErroEstoque);
  assert.throws(() => planejar([{ ...base, onHand: -1 }]), ErroEstoque);
  assert.throws(() => planejar([{ ...base, onHand: 1.5 }]), ErroEstoque);
  assert.throws(() => planejar([{ ...base, maxStock: 5, minStock: 10 }]), ErroEstoque);
  assert.throws(() => planejar([base, base]), /duplicate sku/);
  assert.throws(() => planejar([{ ...base, sku: " " }]), ErroEstoque);
});

test("defaults: unitCost/location/lastCountDays optional", () => {
  const p = planejar([{ sku: "D1", name: "Plain", onHand: 20, minStock: 5,
    maxStock: 50, dailyUse: 1, leadDays: 2 }]);
  assert.equal(p.items[0].unitCost, 0);
  assert.equal(p.items[0].location, "");
  assert.equal(p.tasks.length, 0);
});

test("report speaks en/pt/es and chart is deterministic", () => {
  assert.ok(relatorio(executarDemo(), "en").includes("Task queue"));
  assert.ok(relatorio(executarDemo(), "pt").includes("Fila de tarefas"));
  assert.ok(relatorio(executarDemo(), "es").includes("Cola de tareas"));
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.ok(gerarGrafico().includes("SKU-001"));
});
