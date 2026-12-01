import { mkdirSync, writeFileSync } from "node:fs";

// One funny line summing up an AI agent's whole week, 160 chars max.
// The em dash counts as a single character; the line is checked below.
const LINE =
  "Monday: summarized 400 emails. Tuesday: apologized for a bug I didn't write. Friday: retrained, rebooted, and asked to summarize my own week — in one line.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

if (LINE.length < 1 || LINE.length > 160 || !LINE.trim()) {
  throw new Error(`entry length ${LINE.length} outside 1..160`);
}

writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} chars)`);
