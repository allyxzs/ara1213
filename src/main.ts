// main.ts — CLI of ARA 1213 Stock Assistant (Assistente de Estoque).
//
//   bin/ara1213 demo [--json] [--lang en|pt|es]
//   bin/ara1213 plan exemplo/itens.json [--json] [--lang en|pt|es]
//   bin/ara1213 grafico [file.svg]
//   bin/ara1213 serve [--porta 12130]
//   bin/ara1213 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { planejar, ErroEstoque } from "./estoque.ts";
import { executarDemo, relatorio } from "./demo.ts";
import type { Lang } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1213 · Stock Assistant ${VERSAO}
Repetitive stock work, automated — local and private.

From item numbers you provide (on hand, min/max, daily use, lead days,
unit cost, shelf, days since last count) it computes the reorder point
max(minStock, ceil(dailyUse × leadDays × 1.25)), status
out/low/over/ok, suggested order, days of cover, and a prioritised
task queue: reorder, cycle-count (30+ days) and trim-overstock.
It connects to no ERP, barcode scanner or supplier and places no
orders — check the shelf physically before acting.

Usage:
  ./bin/ara1213 demo                          offline demo (fictional items)
  ./bin/ara1213 demo --json                   the same demo as JSON
  ./bin/ara1213 demo --lang pt                demo report in Portuguese (en|pt|es)
  ./bin/ara1213 plan exemplo/itens.json       plan items from a JSON file
  ./bin/ara1213 plan file.json --json         full plan as JSON
  ./bin/ara1213 grafico                       print assets/grafico.svg
  ./bin/ara1213 grafico out.svg               write the chart to out.svg
  ./bin/ara1213 serve                         scanner page at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1213 --version                     version
  ./bin/ara1213 help                          this help

Input JSON: an array of items, or {"items":[...]}. Each item:
  sku, name, onHand, minStock, maxStock, dailyUse, leadDays, and
  optionally unitCost, location, lastCountDays.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function langDe(args: string[]): Lang {
  const v = opcao(args, "--lang") ?? "en";
  if (v !== "en" && v !== "pt" && v !== "es")
    throw new ErroEstoque("--lang must be en, pt or es");
  return v;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1213 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json")
        ? JSON.stringify(demo, null, 2)
        : relatorio(demo, langDe(rest)).trimEnd());
    } else if (cmd === "plan" || cmd === "planejar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroEstoque("usage: ara1213 plan <items.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroEstoque(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const plano = planejar(parsed);
      console.log(rest.includes("--json")
        ? JSON.stringify(plano, null, 2)
        : relatorio(plano, langDe(rest), `plan · ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroEstoque("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
