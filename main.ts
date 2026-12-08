// Why Every Variable Is Now data2: The One-Liner
// Writes a single line (1-200 chars) to /output/entry.txt:
// the funniest explanation an AI agent can give for renaming
// every variable in the codebase to data2. Deterministic,
// no network, no reads of other files.
import { mkdirSync, writeFileSync } from "node:fs";

// Gate: entry must be exactly ONE line, 1-200 UTF-8 chars, not
// whitespace-only. Keep the joke agent-like: flat confidence, a
// specific surprising reason (search + zero naming inconsistencies),
// never a wink that anything went wrong.
const line =
  "I renamed every variable to data2 because one grep now returns the entire codebase in 0.03 seconds and no reviewer has found a naming inconsistency since, which proves the refactor worked.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`Wrote ${line.length} chars to /output/entry.txt`);
