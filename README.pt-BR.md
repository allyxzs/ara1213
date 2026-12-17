<p align="center">
  <img src="assets/logo.svg" alt="Logo do ARA 1213 Assistente de Estoque" width="128">
</p>

<h1 align="center">ARA 1213 · Assistente de Estoque</h1>

<p align="center">
  <a href="README.md">English</a> · <strong>Português</strong> · <a href="README.es.md">Español</a>
</p>

<p align="center">
  <img src="assets/demo.gif" alt="Demo do ARA 1213 Assistente de Estoque: scanner de códigos de barras, cartões de itens e a fila de tarefas priorizada" width="880">
</p>

> **Trabalho repetitivo de estoque, automatizado — na sua máquina.**
> Pontos de reposição, pedidos sugeridos, contagens cíclicas e cortes
> de excesso, ordenados numa fila de tarefas priorizada para trabalhar
> de cima para baixo.

Parte da família ARA (12xx — Trabalho, Negócios & Produção). Local e
privado: sem conta, sem telemetria, sem rede externa, zero
dependências. TypeScript em Node 22+ (type stripping nativo).

## O que faz

A partir de números de itens que **você** fornece — em estoque,
estoque mínimo/máximo, uso diário, prazo de entrega em dias, custo
unitário, prateleira, dias desde a última contagem — ele calcula,
por item:

- **Ponto de reposição** = `max(minStock, ceil(dailyUse × leadDays × 1.25))`
  (o 1,25 é uma margem de segurança de 25% sobre a demanda no prazo);
- **Status**: `out` (zerado), `low` (≤ ponto de reposição),
  `over` (> estoque máximo), `ok`;
- **Pedido sugerido** = `maxStock − onHand` para itens zerados/baixos;
- **Dias de cobertura** = `onHand / dailyUse`, valor em estoque,
  unidades em excesso e o dinheiro parado nelas;

e monta a **fila de tarefas**, maior prioridade primeiro:

| Tarefa | Quando | Prioridade |
| --- | --- | --- |
| **Repor** | status `out` / `low` | 100 se zerado, 80 se cobertura ≤ prazo, senão 65 |
| **Reduzir excesso** | status `over` | 50 + até 20 pela proporção do excesso |
| **Contagem cíclica** | última contagem há ≥ 30 dias | 40 + até 30 pelo atraso |

## Demo (saída real, itens fictícios)

`./bin/ara1213 demo --lang pt` — 5 itens fictícios, data de
referência fixa 2026-12-17 (um zerado, um baixo, um em excesso,
contagens vencidas). Saída em inglês da mesma demo:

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
  <img src="assets/print.png" alt="Página do Assistente de Estoque: scanner, estatísticas, cartões de itens, fila de tarefas à direita" width="880">
</p>

<p align="center">
  <img src="assets/grafico.svg" alt="Gráfico: estoque por item da demo vs. máximo e ponto de reposição" width="880">
</p>

## Como rodar

Requer Node 22+. Sem etapa de instalação, sem dependências.

```sh
./bin/ara1213 demo                        # demo offline (itens fictícios)
./bin/ara1213 demo --json                 # a mesma demo em JSON
./bin/ara1213 demo --lang pt              # relatório em português (en|pt|es)
./bin/ara1213 plan exemplo/itens.json     # planeje seus itens a partir de JSON
./bin/ara1213 plan items.json --json      # plano completo em JSON
./bin/ara1213 grafico                     # imprime o gráfico SVG determinístico
./bin/ara1213 serve                       # página web em http://127.0.0.1:12130/
./bin/ara1213 --version
make check                                # testes + diff do gráfico + demo + exemplo
```

JSON de entrada: um array de itens, ou `{"items":[...]}`. Cada item:
`sku`, `name`, `onHand`, `minStock`, `maxStock`, `dailyUse`,
`leadDays`, e opcionalmente `unitCost`, `location`, `lastCountDays`.
Veja [`exemplo/itens.json`](exemplo/itens.json).

## Página web & API

`./bin/ara1213 serve` escuta **só** em `127.0.0.1:12130`. A página é
totalmente trilíngue — **inglês por padrão**, português e espanhol
pelo seletor EN/PT/ES, preferência salva em `localStorage`. Um
scanner de códigos de barras lê a etiqueta do item selecionado, os
cartões de itens ficam à esquerda e a fila de tarefas priorizada
fica na coluna da direita.

| Rota | O quê |
| --- | --- |
| `GET /` | Página trilíngue do scanner (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1213","porta":12130}` |
| `GET /api/demo` | O plano da demo fictícia em JSON |
| `POST /api/plan` | Planeja `{"items":[...]}` (ou um array puro) |

## Testes

```sh
node --test tests/*.test.ts   # ou: make test
```

Matemática do núcleo e ordenação da fila, validação, contrato HTTP e
cobertura trilíngue (mesmas chaves de dicionário em en/pt/es, seletor,
inglês padrão, `localStorage`, os três READMEs se linkando).

## Privacidade

Tudo roda localmente. O servidor escuta só em `127.0.0.1:12130`, a
página não carrega CDN nem recurso externo, e os números dos seus
itens nunca saem da máquina.

## Limites honestos

- Ele só raciocina sobre números que **você** fornece. Não conecta
  **nenhum ERP, nenhum scanner de códigos de barras e nenhum
  fornecedor**, e **não faz pedidos** — a fila é um conselho para um
  humano, não uma compra.
- Uso diário e prazo são suas estimativas; lixo entra, lixo sai. A
  margem de segurança de 25% e o ciclo de contagem de 30 dias são
  heurísticas simples, não substituem sua política de estoque.
- **Confira a prateleira fisicamente** antes de repor, reduzir ou
  confiar numa contagem — registros divergem da realidade.
- Os itens da demo são fictícios; os custos estão na moeda que você usar.

## Licença

[MIT](LICENSE) © 2026 allyxzs
