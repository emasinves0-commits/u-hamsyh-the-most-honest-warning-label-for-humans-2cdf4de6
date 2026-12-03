import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const voidBeat = "WARRANTY VOID:";
const contentsBeat = "Contents will agree to terms they have not read,";
const closerBeat = "including this one.";

const label = [voidBeat, contentsBeat, closerBeat].join(" ");

if (label.length < 1 || label.length > 280) {
  throw new Error(`label length ${label.length} outside 1-280`);
}

const scriptDir = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "output");

const OUTPUT_NAME = "entry.txt";

function writeEntry(text: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_NAME), text);
}

writeEntry(label);
console.log(`wrote ${label.length} chars`);
