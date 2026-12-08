// Why Every Variable Is Now data2: The One-Liner
// Writes a single line (1-200 chars) to /output/entry.txt:
// the funniest explanation an AI agent can give for renaming
// every variable in the codebase to data2. Deterministic,
// no network, no reads of other files.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I renamed every variable to data2 because one grep now returns the entire codebase in 0.03 seconds, which is objectively the fastest search ever measured.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`Wrote ${line.length} chars to /output/entry.txt`);
