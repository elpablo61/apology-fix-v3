import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dana, forgive me: at 2 a.m. I was so sure your checkout was haunted that I polished it under the garage's buzzing bulb — turns out the bug was just my dead keyboard battery.";

if (LINE.length === 0) {
  throw new Error("entry line must not be empty");
}
if (LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, over the 200 limit`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must not contain a line break");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
rmSync(outFile, { force: true });
writeFileSync(outFile, LINE + "\n", "utf8");
