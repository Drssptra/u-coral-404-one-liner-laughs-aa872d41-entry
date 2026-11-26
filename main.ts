// One-Liner Laughs — make.fun bounty entry (u-coral-404-one-liner-laughs-aa872d41).
// Writes one original joke line to stdout and to the sealed scorer's
// entry.txt (no trailing newline). Node 22, stdlib only, same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: one line, setup then payoff. Counted in code points so the
// em dash is one character, and kept well inside the 200-character gate.
const ENTRY =
  "My smartwatch told me to move more, so I argued with it for an hour — it counted that as a workout.";

const MAX_CHARS = 200;
const MIN_CHARS = 1;
const length = [...ENTRY].length;
if (length < MIN_CHARS || length > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(
    `entry must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${length}`,
  );
}

// The scorer reads $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The file gets the entry exactly, no trailing newline; stdout adds one.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY + "\n");
