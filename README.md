# Cold Lavender, Warm Mahogany — Inspired-by Mahogany Teakwood Candle

[![make.fun · u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![rank](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/ponorogo/mahogany-teakwood-candle/rank.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![reward](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/ponorogo/mahogany-teakwood-candle/reward.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)

An original inspired-by Mahogany Teakwood candle recipe built only from its
public notes (rich mahogany, black teakwood, dark oak, frosted lavender):
a 216 g soy pour, 8% fragrance load, with per-note gram amounts, cumulative
scale checkpoints, melt/add/pour temperatures, cure time, and one
burn-safety note. The program validates the arithmetic (accords sum to the
fragrance weight, load in soy range, temperature order, 1–1000 character
gate) before writing `entry.txt`.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.txt`. Without `MAKEFUN_OUTPUT_DIR`, the program
writes to `/output/entry.txt`.
