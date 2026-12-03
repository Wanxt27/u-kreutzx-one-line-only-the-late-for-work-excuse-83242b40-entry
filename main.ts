// One Line Only — The Late-for-Work Excuse.
// Writes one single-line excuse for being late to work to
// $OUTPUT_DIR/entry.txt (default /output/entry.txt), with no trailing
// newline, so the file holds exactly the line and nothing else.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — the lift stalled and I spent forty minutes talking a stranger out of proposing to the lift mirror.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

const back = readFileSync(target, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${target}: ${back.length} chars`);
console.log(back);
