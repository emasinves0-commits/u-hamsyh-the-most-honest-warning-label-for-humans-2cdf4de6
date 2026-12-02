// The Most Honest Warning Label for Humans
// Emits a single-line warning label for the box of a human being.
//
// The label pairs a genuine packaging instruction ("Store upright") with a
// confession almost every reader recognises: the arguments we rehearse in
// the shower, and win, every single time. It reads as a printed label,
// names a universal truth, and lands its laugh through understatement.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LABEL =
  "Store upright: contents will rehearse arguments in the shower and win every one.";

// Guard rails from the competition gate: one line of plain text, at most
// 25 words and 180 characters, never blank. Fail loudly rather than emit
// an entry the sealed scorer would mark invalid.
function assertLabelFitsGate(text: string): void {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (text.includes("\n")) throw new Error("label must be a single line");
  if (words === 0 || words > 25) throw new Error(`word count ${words} outside 1..25`);
  if (text.length < 1 || text.length > 180) throw new Error(`length ${text.length} outside 1..180`);
}

assertLabelFitsGate(LABEL);

// The grader may run this entrypoint from any working directory, so every
// path is resolved from this script's own location, never from the CWD.
const scriptDir = dirname(fileURLToPath(import.meta.url));

// Prefer the harness-provided output directory; fall back to a local
// "output" folder beside the script for manual test runs.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LABEL, "utf8");
