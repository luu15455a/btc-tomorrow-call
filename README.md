# BTC Tomorrow: The Sharpest One-Line Call

make.fun entry. `main.ts` (Node 22, standard library only, no network) writes one
sharp BTC/USD closing-price call to `/output/entry.txt`.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Entry (121 chars):

> BTC closes Dec 12 at $48,660: 38.2% retracement of the $51,054-$47,182 flush as CPI volatility fades; dead below $47,182.

One exact number, computed from a real level (the 38.2% retracement of the
$51,054 → $47,182 flush), one causal mechanism (post-CPI dead-cat bounce after
a liquidation flush), one precise invalidation (an hourly close below $47,182,
the flush low, kills the call).
