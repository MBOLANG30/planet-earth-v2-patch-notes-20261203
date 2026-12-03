import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v2.0: Fixed a bug where rain only fell on days you forgot your umbrella.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// not only whitespace, on a single line.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line must be 1-180 characters, got ${LINE.length}`);
}
if (/[\r\n]/.test(LINE) || LINE.trim().length === 0) {
  throw new Error("entry line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
