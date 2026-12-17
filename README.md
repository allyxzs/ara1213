<p align="center">
  <img src="assets/logo.svg" alt="ARA 1213 Stock Assistant logo" width="128">
</p>

<h1 align="center">ARA 1213 · Stock Assistant</h1>

<p align="center">
  <strong>English</strong> · <a href="README.pt-BR.md">Português</a> · <a href="README.es.md">Español</a>
</p>

<p align="center">
  <img src="assets/demo.gif" alt="ARA 1213 Stock Assistant demo: barcode scanner hero, item cards and the prioritised task queue" width="880">
</p>

> **Repetitive stock work, automated — on your own machine.**
> Reorder points, suggested orders, cycle counts and overstock trims,
> sorted into one prioritised task queue you work top to bottom.

Part of the ARA family (12xx — Work, Business & Production). Local and
private: no account, no telemetry, no external network, zero
dependencies. TypeScript on Node 22+ (native type stripping).

## What it does

From item numbers **you** provide — on hand, min/max stock, daily use,
lead days, unit cost, shelf location, days since the last count — it
computes, per item:

- **Reorder point** = `max(minStock, ceil(dailyUse × leadDays × 1.25))`
  (the 1.25 is a 25% safety margin over lead-time demand);
- **Status**: `out` (on hand = 0), `low` (≤ reorder point),
  `over` (> max stock), `ok`;
- **Suggested order** = `maxStock − onHand` for out/low items;
- **Days of cover** = `onHand / dailyUse`, stock value, excess units
  and the money tied up in them;

and builds the **task queue**, highest priority first:

| Task | When | Priority |
| --- | --- | --- |
| **Reorder** | status `out` / `low` | 100 if out, 80 if cover ≤ lead days, else 65 |
| **Trim overstock** | status `over` | 50 + up to 20 by excess ratio |
| **Cycle-count** | last count ≥ 30 days ago | 40 + up to 30 by how overdue |

## Demo (real output, fictional items)

`./bin/ara1213 demo` — 5 fictional items, fixed reference date
2026-12-17 (one out of stock, one low, one overstock, overdue counts):

```text
ARA 1213 Stock Assistant — demo (fictional items) (2026-12-17)
Items: 5 · Units on hand: 485 · Stock value: 1797.40
out 1 · low 1 · over 1 · ok 2

  SKU-001  Coffee beans 1 kg      out   on hand    0  reorder point  25  cover 0d  order 60  @A-01
  SKU-002  Recycled A4 paper      low   on hand   18  reorder point  20  cover 6d  order 102  @A-02
  SKU-003  USB-C cables           over  on hand  340  reorder point  44  cover 68d  excess 140  @B-03
  SKU-004  Hand soap refill       ok    on hand   85  reorder point  30  cover 34d  @C-01
  SKU-005  AA batteries (pack)    ok    on hand   42  reorder point  25  cover 7d  @B-01

Task queue (priority order): 5
  1. [REORDER p100] SKU-001 Coffee beans 1 kg ×60 · est. cost 1110.00 @A-01
  2. [REORDER p65] SKU-002 Recycled A4 paper ×102 · est. cost 632.40 @A-02
  3. [TRIM-OVERSTOCK p64] SKU-003 USB-C cables ×140 @B-03
  4. [CYCLE-COUNT p50] SKU-004 Hand soap refill ×85 @C-01
  5. [CYCLE-COUNT p45] SKU-002 Recycled A4 paper ×18 @A-02
```

<p align="center">
  <img src="assets/print.png" alt="Stock Assistant page: scanner hero, stats, item cards, task queue on the right" width="880">
</p>

<p align="center">
  <img src="assets/grafico.svg" alt="Chart: on hand per demo item vs max stock and reorder point" width="880">
</p>

## How to run

Requires Node 22+. No install step, no dependencies.

```sh
./bin/ara1213 demo                        # offline demo (fictional items)
./bin/ara1213 demo --json                 # the same demo as JSON
./bin/ara1213 demo --lang pt              # report in Portuguese (en|pt|es)
./bin/ara1213 plan exemplo/itens.json     # plan your items from JSON
./bin/ara1213 plan items.json --json      # full plan as JSON
./bin/ara1213 grafico                     # print the deterministic SVG chart
./bin/ara1213 serve                       # web page at http://127.0.0.1:12130/
./bin/ara1213 --version
make check                                # tests + chart diff + demo + example
```

Input JSON: an array of items, or `{"items":[...]}`. Each item: `sku`,
`name`, `onHand`, `minStock`, `maxStock`, `dailyUse`, `leadDays`, and
optionally `unitCost`, `location`, `lastCountDays`. See
[`exemplo/itens.json`](exemplo/itens.json).

## Web page & API

`./bin/ara1213 serve` binds **only** to `127.0.0.1:12130`. The page is
fully trilingual — **English by default**, Português and Español via
the EN/PT/ES selector, preference saved in `localStorage`. A barcode
scanner hero reads the selected item's shelf label, item cards sit on
the left and the prioritised task queue lives in the right rail.

| Route | What |
| --- | --- |
| `GET /` | Trilingual scanner page (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1213","porta":12130}` |
| `GET /api/demo` | The fictional demo plan as JSON |
| `POST /api/plan` | Plan `{"items":[...]}` (or a bare array) |

## Tests

```sh
node --test tests/*.test.ts   # or: make test
```

Core math and queue ordering, validation, the HTTP contract, and
trilingual coverage (same dictionary keys in en/pt/es, selector,
EN default, `localStorage`, the three READMEs linking each other).

## Privacy

Everything runs locally. The server listens only on `127.0.0.1:12130`,
the page loads no CDN or external resource, and your item numbers
never leave the machine.

## Honest limits

- It only reasons over numbers **you** provide. It connects to **no
  ERP, no barcode scanner hardware and no supplier**, and it **places
  no orders** — the queue is advice for a human, not a purchase.
- Daily use and lead days are your estimates; garbage in, garbage out.
  The 25% safety margin and 30-day count cycle are simple heuristics,
  not a substitute for your own inventory policy.
- **Check the shelf physically** before reordering, trimming or
  trusting a count — records drift from reality.
- Demo items are fictional; costs are in whatever currency you use.

## License

[MIT](LICENSE) © 2026 allyxzs
