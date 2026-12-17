import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1213", porta: 12130 });
});

test("GET /api/demo returns the fictional plan", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.itemCount, 5);
  assert.equal(d.summary.statusCounts.out, 1);
  assert.ok(d.tasks.length >= 5);
});

test("POST /api/plan plans user items", async () => {
  const r = await fetch(`${baseUrl}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ items: [{ sku: "Z1", name: "Tape", onHand: 0, minStock: 5,
      maxStock: 40, dailyUse: 2, leadDays: 3, unitCost: 1.5, location: "E-01", lastCountDays: 45 }] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.items[0].status, "out");
  assert.equal(d.items[0].suggestedOrder, 40);
  assert.ok(d.tasks.some((t: { type: string }) => t.type === "reorder"));
  assert.ok(d.tasks.some((t: { type: string }) => t.type === "cycle-count"));
});

test("POST /api/plan rejects invalid JSON and invalid items", async () => {
  const bad = await fetch(`${baseUrl}/api/plan`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ items: [{ sku: "Z", onHand: -1 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1213"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
