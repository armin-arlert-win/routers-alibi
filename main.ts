import { mkdirSync, writeFileSync } from "node:fs";

// The Router's Alibi — one line, 120 characters, spoken by the WiFi router
// itself as its excuse for dropping the connection mid-presentation.
// The gate requires 1-140 characters; fail loudly rather than ship a bad line.
const text =
  "I dropped you mid-presentation on purpose \u2014 you were about to say 'as per my last email' and I couldn't let that happen.";

if (text.length < 1 || text.length > 140 || text.trim().length === 0) {
  throw new Error(`entry must be 1-140 characters, got ${text.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Create the directory if missing; never remove /output itself, only write into it.
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
