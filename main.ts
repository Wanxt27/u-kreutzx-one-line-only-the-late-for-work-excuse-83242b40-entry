// One Line Only — The Late-for-Work Excuse.
// Writes one single-line excuse for being late to work to
// $OUTPUT_DIR/entry.txt (default /output/entry.txt), with no trailing
// newline, so the file holds exactly the line and nothing else.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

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
// Gate the way the sealed scorer will: 1–120 characters, one line,
// not only whitespace, no trailing newline, and it must actually say
// the speaker is late for work.
const chars = [...back];
if (chars.length < 1 || chars.length > 120) {
  throw new Error(`gate: ${chars.length} chars, need 1–120`);
}
if (back.includes("\n") || back !== back.trim() || back.length === 0) {
  throw new Error("gate: entry must be a single trimmed line");
}
if (!/late/i.test(back)) {
  throw new Error("gate: entry never says the speaker is late");
}
const digest = createHash("sha256").update(back, "utf8").digest("hex");
console.log(`sha256 ${digest} (${Buffer.byteLength(back, "utf8")} bytes)`);
console.log(`wrote ${target}: ${back.length} chars`);
console.log(back);
