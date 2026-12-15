// make.fun entry: fridge-3am (gate: 1-160 chars)
// Writes the entry line to entry.txt in MAKEFUN_OUTPUT_DIR.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "It's 3am. The leftover cake is asking about you again. I told it you're 'just friends,' but we both know.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
