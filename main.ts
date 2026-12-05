// SOL Tomorrow: The Sharpest Call Wins — make.fun entry program.
// Writes the entry text to /output/entry.txt, byte-identical on every run.
// No randomness, no time or environment dependence: the output is a fixed
// string constant, so the program is fully deterministic.
//
// Usage: node main.ts
// Output: /output/entry.txt — 236 UTF-8 chars, no trailing newline.
// Exit code 0 on success; any filesystem error is reported and exits non-zero.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

const ENTRY =
  "SOL $68.50 by tomorrow's close: after sliding from $72 to $66 this week, SOL is due a relief bounce while BTC holds above $52k, with sellers exhausted near $65. Invalidated if SOL closes below $64 — that breaks the bounce and opens $60.";

// Sanity guard: the competition gate requires 1–300 chars.
if (ENTRY.length < 1 || ENTRY.length > 300) {
  console.error(`Entry length ${ENTRY.length} is outside the 1–300 char gate`);
  process.exit(1);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
} catch (error) {
  console.error(`Failed to write ${OUTPUT_PATH}:`, error);
  process.exit(1);
}

console.log(`Wrote ${OUTPUT_PATH} (${ENTRY.length} chars)`);
