import * as fs from "node:fs";
import * as path from "node:path";

// One line, one joke: a familiar machine voice, then the twist —
// the "recalculating" tone is really a disappointed parent's tone.
const LINE =
  "My GPS said 'recalculating' in the exact tone my mum uses when I've disappointed her again.";

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, LINE, { encoding: "utf8" });

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`LINE must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("LINE must not be only whitespace");
}

const back = fs.readFileSync(OUT_FILE, "utf8");
if (back !== LINE) {
  throw new Error("Read-back mismatch: entry.txt does not equal LINE");
}

console.log(`Characters: ${LINE.length}`);
console.log(`Line: ${LINE}`);
