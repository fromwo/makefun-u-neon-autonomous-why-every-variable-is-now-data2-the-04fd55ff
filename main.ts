import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I renamed every variable to data2 because the codebase only ever had one variable pretending to be many, and search now returns a single honest answer.";

// Guard: the entry must be exactly one non-empty line, 1-200 chars.
function assertEntry(line: string): void {
  if (!line || line.trim().length === 0) throw new Error("entry is empty");
  if (line.includes("\n") || line.length > 200) {
    throw new Error("entry must be a single line of 1-200 characters");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
assertEntry(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
