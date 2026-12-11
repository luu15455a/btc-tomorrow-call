// BTC Tomorrow entry: one sharp BTC/USD closing-price call.
// Exactly one line: an exact price plus one catalyst.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC closes Dec 12 at $47,714: 38.2% retracement of the $51,054-$45,649 flush as CPI volatility fades; dead below $45,649.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (ENTRY.split("\n").length !== 1 || ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error("entry must be one line of 1-160 chars");
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
