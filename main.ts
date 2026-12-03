// main.ts — writes the grandma explanation to the output entry.txt.
// Entry for make.fun bounty "Explain make.fun to a Grandma".
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
// The gate for this bounty: /output/entry.txt must be UTF-8 text of
// 1 to 280 characters, not only white space. main.ts enforces the same
// limits locally before writing, so a bad entry fails here, not at grade time.
const text = raw.trim();
const chars = [...text].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry.txt must be 1-280 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only white space");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${join(outDir, "entry.txt")} (${chars} characters).`);
console.log(`Preview: ${text.slice(0, 80)}...`);
