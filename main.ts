// one-shot-ts-prompt-formula
//
// Emits the reusable prompt formula a developer pastes to an AI coding
// agent to ship a clean, zero-bug TypeScript app in a single pass.
// Run:  node main.ts [--app NAME] [--goal TEXT] [--user WHO] [--stack STACK]
// Writes the formula to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: same input always produces the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula. Kept at 979 characters: the make.fun gate requires the
// emitted text to be 1-1000 characters, so every line earns its place.
// Bracketed tokens are placeholders the developer fills per project.
const FORMULA = [
  "ROLE: senior TypeScript engineer. Build [APP] — [GOAL] — for [USER], on [STACK].",
  "NON-NEGOTIABLE: (1) Strict TS (strict, noUncheckedIndexedAccess). Never any, unknown casts, @ts-ignore, @ts-expect-error, or non-null assertions — unknowns become discriminated unions, switches exhaustive. (2) Errors: every fallible call returns Result<T, E> or throws a typed error; never swallow an error; no console.log shipped. (3) No global mutable state; inject all dependencies. (4) Tests: unit-test every branch, integration-test each user flow.",
  "GATE — all must pass, fix the code never the gate: tsc --noEmit clean; eslint zero warnings; npm test green, 100% coverage of new code.",
  "PROOF BEFORE SHIPPED: run the app as a first-time user; list each acceptance criterion PASS/FAIL with the command/output proving it. Ship only when all pass. If a rule blocks the goal, stop and ask — never weaken a rule silently.",
  "REUSE: scope=[MVP|FULL]; auth=[NONE|JWT|OAUTH]; fill the brackets per project.",
].join("\n");

const TOKENS = ["APP", "GOAL", "USER", "STACK"] as const;

function parseArgs(argv: string[]): Record<string, string> {
  const values: Record<string, string> = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith("--") && i + 1 < argv.length) {
      const key = arg.slice(2).toUpperCase();
      if ((TOKENS as readonly string[]).includes(key)) {
        values[key] = argv[i + 1];
        i++;
      }
    }
  }
  return values;
}

function fillPlaceholders(text: string, values: Record<string, string>): string {
  let out = text;
  for (const token of TOKENS) {
    if (values[token] !== undefined) {
      out = out.split(`[${token}]`).join(values[token]);
    }
  }
  return out;
}

function main(): void {
  const values = parseArgs(process.argv.slice(2));
  const text = fillPlaceholders(FORMULA, values);
  if (text.length < 1 || text.length > 1000) {
    // The scorer owns the 1-1000 gate; warn but still emit, so a long
    // --app/--goal fill never crashes the run. The default (unfilled)
    // formula is 979 chars and always passes.
    console.error(`warning: formula is ${text.length} chars (gate is 1-1000)`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${text.length} chars, ${Buffer.byteLength(text, "utf8")} bytes)`);
}

main();
