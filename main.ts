// Typing Dots, Then Nothing: The One-Liner Contest
//
// Writes the entry one-liner (137 characters, limit 140) to entry.txt inside
// MAKEFUN_OUTPUT_DIR (default /output, falling back to the current directory
// when that is not writable). Plain Node.js standard library, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Uncle Ray typed for nine minutes in the family group chat, hunting for 'ok' with one finger — then gave up and sent a photo of his thumb.";

if (LINE.length > 140) {
  throw new Error(`Entry is ${LINE.length} characters, over the 140 limit.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
  console.log(`Wrote ${join(outDir, "entry.txt")} (${LINE.length} characters)`);
} catch {
  const fallback = join(process.cwd(), "entry.txt");
  writeFileSync(fallback, LINE + "\n", "utf8");
  console.log(`Wrote ${fallback} (${LINE.length} characters)`);
}

console.log(LINE);
