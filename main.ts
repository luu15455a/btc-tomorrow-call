// BTC Tomorrow: The Sharpest One-Line Call — make.fun entry.
// Writes one sharp BTC/USD closing-price call to /output/entry.txt.
// Node 22, standard library only, no network.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line =
  'BTC closes Dec 12 at $48,660: 38.2% retracement of the $51,054-$47,182 flush as CPI volatility fades; dead below $47,182.';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
