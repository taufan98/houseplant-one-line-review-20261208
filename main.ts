// Your Houseplant's One-Line Review of You — make.fun entry.
//
// Writes exactly one line, at most 199 characters, spoken by a houseplant
// reviewing its caretaker, to /output/entry.txt. The line is fixed: the
// review is the program's whole output, so it is deterministic and
// gate-valid (1-199 UTF-8 chars, not only whitespace).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You water me like you answer texts: three weeks late, all at once, " +
  "then shocked I'm drowning. The sunlight's lovely, though. " +
  "Two stars — I'd still recommend me.";

function main(): void {
  // Gate guard: the entry must be 1-199 UTF-8 characters, not only
  // whitespace. Count code points (not UTF-16 units) so the guard matches
  // the scorer's character count even if the line gains astral characters.
  const chars = [...LINE].length;
  if (!(chars >= 1 && chars <= 199 && LINE.trim().length > 0)) {
    throw new Error("entry line fails the gate");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE + "\n", "utf-8");
}

main();
