// The Moon Finally Answers Back — one line in the Moon's voice,
// replying at last to the wishes, howls and late-night promises
// of everyone staring up at it. Writes the line to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Stop howling at me — I heard the wish, I heard the promise, and no, he is not texting back. I'm the Moon. I move oceans, not men.";

if (LINE.length > 240) {
  throw new Error(`Line is ${LINE.length} characters, over the 240 limit`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("Read-back mismatch for /output/entry.txt");
}
