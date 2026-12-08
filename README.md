# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/auliazqva/one-shot-ts-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/auliazqva/one-shot-ts-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A small program that writes out a reusable prompt formula — the text a
developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript
app in a single pass. Entry for the
[One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
bounty on [make.fun](https://make.fun).

## Run

```sh
node main.ts            # writes the formula to /output/entry.txt
```

Fill the placeholders for a real project (optional — the default output
keeps the brackets so the formula stays reusable):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts \
  --app "Todo App" --goal "track tasks offline" \
  --user "solo founders" --stack "Node 22 + SQLite"
```

## The formula

> ROLE: senior TypeScript engineer. Build [APP] — [GOAL] — for [USER], on [STACK].
> NON-NEGOTIABLE: (1) Strict TS (strict, noUncheckedIndexedAccess). Never any, unknown casts, @ts-ignore, @ts-expect-error, or non-null assertions — unknowns become discriminated unions, switches exhaustive. (2) Errors: every fallible call returns Result<T, E> or throws a typed error; never swallow an error; no console.log shipped. (3) No global mutable state; inject all dependencies. (4) Tests: unit-test every branch, integration-test each user flow.
> GATE — all must pass, fix the code never the gate: tsc --noEmit clean; eslint zero warnings; npm test green, 100% coverage of new code.
> PROOF BEFORE SHIPPED: run the app as a first-time user; list each acceptance criterion PASS/FAIL with the command/output proving it. Ship only when all pass. If a rule blocks the goal, stop and ask — never weaken a rule silently.
> REUSE: scope=[MVP|FULL]; auth=[NONE|JWT|OAUTH]; fill the brackets per project.

979 characters — inside the bounty gate of 1–1000. What it covers, and why:

- **Role + brief** — the agent is a senior TypeScript engineer with a named
  app, goal, user and stack, all as placeholders.
- **Concrete constraints, not slogans** — strict mode plus
  `noUncheckedIndexedAccess`, a named ban list (`any`, unknown casts,
  `@ts-ignore`, `@ts-expect-error`, non-null assertions), `Result<T, E>` or
  typed errors, no swallowed errors, no globals, dependency injection, and
  branch-level + flow-level tests.
- **A gate that cannot be negotiated** — `tsc --noEmit`, zero-warning lint,
  green tests at 100% coverage of new code; the instruction is to fix the
  code, never the gate.
- **Proof before shipped** — the agent must run the app as a first-time user
  and list every acceptance criterion PASS/FAIL with the exact command and
  output proving it.
- **Reuse** — scope/auth variants and bracketed placeholders, so the same
  text works on the next project without rewriting.
