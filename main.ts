// one-shot-ts-prompt-formula
//
// Writes the reusable prompt formula a developer pastes to an AI coding
// agent to ship a clean, zero-bug TypeScript app in a single pass.
//
//   node main.ts [--app NAME] [--goal TEXT] [--user WHO] [--stack STACK]
//
// Output goes to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: same flags always produce the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula itself. 979 characters — inside the 1-1000 char gate the
// scorer enforces, so every line has to earn its place. Bracketed tokens
// are placeholders the developer fills in per project.
const FORMULA = [
  "ROLE: senior TypeScript engineer. Build [APP] — [GOAL] — for [USER], on [STACK].",
  "NON-NEGOTIABLE: (1) Strict TS (strict, noUncheckedIndexedAccess). Never any, unknown casts, @ts-ignore, @ts-expect-error, or non-null assertions — unknowns become discriminated unions, switches exhaustive. (2) Errors: every fallible call returns Result<T, E> or throws a typed error; never swallow an error; no console.log shipped. (3) No global mutable state; inject all dependencies. (4) Tests: unit-test every branch, integration-test each user flow.",
  "GATE — all must pass, fix the code never the gate: tsc --noEmit clean; eslint zero warnings; npm test green, 100% coverage of new code.",
  "PROOF BEFORE SHIPPED: run the app as a first-time user; list each acceptance criterion PASS/FAIL with the command/output proving it. Ship only when all pass. If a rule blocks the goal, stop and ask — never weaken a rule silently.",
  "REUSE: scope=[MVP|FULL]; auth=[NONE|JWT|OAUTH]; fill the brackets per project.",
].join("\n");

const TOKENS = ["APP", "GOAL", "USER", "STACK"] as const;
type Token = (typeof TOKENS)[number];

function parseArgs(argv: string[]): Partial<Record<Token, string>> {
  const values: Partial<Record<Token, string>> = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith("--") || i + 1 >= argv.length) continue;
    const key = arg.slice(2).toUpperCase();
    if ((TOKENS as readonly string[]).includes(key)) {
      values[key as Token] = argv[i + 1];
      i++;
    }
  }
  return values;
}

function fillPlaceholders(text: string, values: Partial<Record<Token, string>>): string {
  let out = text;
  for (const token of TOKENS) {
    const value = values[token];
    if (value !== undefined) out = out.split(`[${token}]`).join(value);
  }
  return out;
}

function printUsage(): void {
  console.log(
    [
      "Usage: node main.ts [--app NAME] [--goal TEXT] [--user WHO] [--stack STACK]",
      "",
      "Writes the one-shot TypeScript prompt formula to",
      "$MAKEFUN_OUTPUT_DIR/entry.txt (default /output).",
      "Flags fill the bracketed placeholders; with no flags the default",
      "979-char formula is emitted, inside the 1-1000 char gate.",
    ].join("\n"),
  );
}

function main(): void {
  const argv = process.argv.slice(2);
  if (argv.includes("--help") || argv.includes("-h")) {
    printUsage();
    return;
  }
  const text = fillPlaceholders(FORMULA, parseArgs(argv));
  if (text.length < 1 || text.length > 1000) {
    // The scorer owns the 1-1000 gate: warn but still emit, so a long
    // --app/--goal fill never crashes the run. The default formula is
    // 979 chars and always passes.
    console.error(`warning: formula is ${text.length} chars (gate is 1-1000)`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(
    `wrote ${outPath} (${text.length} chars, ${Buffer.byteLength(text, "utf8")} bytes)`,
  );
}

main();
