# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1213 Stock Assistant (Assistente de Estoque /
  Asistente de Inventario), family 12xx Trabalho, Negócios & Produção.
- Reorder point `max(minStock, ceil(dailyUse × leadDays × 1.25))`,
  status out/low/over/ok, suggested order, days of cover, stock value
  and a prioritised task queue (reorder, cycle-count at 30+ days,
  trim-overstock).
- CLI: `demo [--json] [--lang en|pt|es]`, `plan <items.json>`,
  `grafico`, `serve`, `--version`.
- Local API on 127.0.0.1:12130 (`/api/health`, `/api/demo`,
  `POST /api/plan`) and a trilingual barcode-scanner page (EN default,
  PT, ES) with the task queue in the right rail and a saved language
  preference.
- Deterministic demo (5 fictional items, 2026-12-17) and chart.
