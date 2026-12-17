<p align="center">
  <img src="assets/logo.svg" alt="Logo de ARA 1213 Asistente de Inventario" width="128">
</p>

<h1 align="center">ARA 1213 · Asistente de Inventario</h1>

<p align="center">
  <a href="README.md">English</a> · <a href="README.pt-BR.md">Português</a> · <strong>Español</strong>
</p>

<p align="center">
  <img src="assets/demo.gif" alt="Demo de ARA 1213 Asistente de Inventario: escáner de códigos de barras, tarjetas de artículos y la cola de tareas priorizada" width="880">
</p>

> **Trabajo repetitivo de inventario, automatizado — en tu máquina.**
> Puntos de reposición, pedidos sugeridos, conteos cíclicos y recortes
> de exceso, ordenados en una cola de tareas priorizada para trabajar
> de arriba abajo.

Parte de la familia ARA (12xx — Trabajo, Negocios & Producción). Local
y privado: sin cuenta, sin telemetría, sin red externa, cero
dependencias. TypeScript en Node 22+ (type stripping nativo).

## Qué hace

A partir de números de artículos que **tú** proporcionas — en stock,
stock mínimo/máximo, uso diario, plazo de entrega en días, costo
unitario, estante, días desde el último conteo — calcula, por
artículo:

- **Punto de reposición** = `max(minStock, ceil(dailyUse × leadDays × 1.25))`
  (el 1,25 es un margen de seguridad del 25% sobre la demanda en plazo);
- **Estado**: `out` (sin stock), `low` (≤ punto de reposición),
  `over` (> stock máximo), `ok`;
- **Pedido sugerido** = `maxStock − onHand` para artículos sin/bajo stock;
- **Días de cobertura** = `onHand / dailyUse`, valor en stock,
  unidades en exceso y el dinero inmovilizado en ellas;

y arma la **cola de tareas**, mayor prioridad primero:

| Tarea | Cuándo | Prioridad |
| --- | --- | --- |
| **Reponer** | estado `out` / `low` | 100 si sin stock, 80 si cobertura ≤ plazo, si no 65 |
| **Reducir exceso** | estado `over` | 50 + hasta 20 por proporción del exceso |
| **Conteo cíclico** | último conteo hace ≥ 30 días | 40 + hasta 30 por el atraso |

## Demo (salida real, artículos ficticios)

`./bin/ara1213 demo --lang es` — 5 artículos ficticios, fecha de
referencia fija 2026-12-17 (uno sin stock, uno bajo, uno en exceso,
conteos vencidos). Salida en inglés de la misma demo:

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
  <img src="assets/print.png" alt="Página del Asistente de Inventario: escáner, estadísticas, tarjetas de artículos, cola de tareas a la derecha" width="880">
</p>

<p align="center">
  <img src="assets/grafico.svg" alt="Gráfico: stock por artículo de la demo vs. máximo y punto de reposición" width="880">
</p>

## Cómo ejecutar

Requiere Node 22+. Sin paso de instalación, sin dependencias.

```sh
./bin/ara1213 demo                        # demo sin conexión (artículos ficticios)
./bin/ara1213 demo --json                 # la misma demo en JSON
./bin/ara1213 demo --lang es              # informe en español (en|pt|es)
./bin/ara1213 plan exemplo/itens.json     # planifica tus artículos desde JSON
./bin/ara1213 plan items.json --json      # plan completo en JSON
./bin/ara1213 grafico                     # imprime el gráfico SVG determinista
./bin/ara1213 serve                       # página web en http://127.0.0.1:12130/
./bin/ara1213 --version
make check                                # pruebas + diff del gráfico + demo + ejemplo
```

JSON de entrada: un arreglo de artículos, o `{"items":[...]}`. Cada
artículo: `sku`, `name`, `onHand`, `minStock`, `maxStock`, `dailyUse`,
`leadDays`, y opcionalmente `unitCost`, `location`, `lastCountDays`.
Ver [`exemplo/itens.json`](exemplo/itens.json).

## Página web & API

`./bin/ara1213 serve` escucha **solo** en `127.0.0.1:12130`. La página
es totalmente trilingüe — **inglés por defecto**, portugués y español
con el selector EN/PT/ES, preferencia guardada en `localStorage`. Un
escáner de códigos de barras lee la etiqueta del artículo
seleccionado, las tarjetas quedan a la izquierda y la cola de tareas
priorizada vive en la columna de la derecha.

| Ruta | Qué |
| --- | --- |
| `GET /` | Página trilingüe del escáner (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1213","porta":12130}` |
| `GET /api/demo` | El plan de la demo ficticia en JSON |
| `POST /api/plan` | Planifica `{"items":[...]}` (o un arreglo puro) |

## Pruebas

```sh
node --test tests/*.test.ts   # o: make test
```

Matemática del núcleo y orden de la cola, validación, contrato HTTP y
cobertura trilingüe (mismas claves de diccionario en en/pt/es,
selector, inglés por defecto, `localStorage`, los tres READMEs
enlazándose entre sí).

## Privacidad

Todo funciona localmente. El servidor escucha solo en
`127.0.0.1:12130`, la página no carga CDN ni recursos externos, y los
números de tus artículos nunca salen de la máquina.

## Límites honestos

- Solo razona sobre números que **tú** proporcionas. No conecta
  **ningún ERP, ningún escáner de códigos de barras ni ningún
  proveedor**, y **no hace pedidos**: la cola es un consejo para un
  humano, no una compra.
- El uso diario y el plazo son tus estimaciones; basura entra, basura
  sale. El margen de seguridad del 25% y el ciclo de conteo de 30 días
  son heurísticas simples, no sustituyen tu política de inventario.
- **Verifica físicamente el estante** antes de reponer, reducir o
  confiar en un conteo: los registros divergen de la realidad.
- Los artículos de la demo son ficticios; los costos están en la
  moneda que uses.

## Licencia

[MIT](LICENSE) © 2026 allyxzs
