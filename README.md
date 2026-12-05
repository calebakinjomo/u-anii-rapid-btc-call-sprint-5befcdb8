# Rapid BTC Call Sprint

[![make.fun](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/calebakinjomo/u-anii-rapid-btc-call-sprint-5befcdb8/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/calebakinjomo/u-anii-rapid-btc-call-sprint-5befcdb8/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

Entry for the [Rapid BTC Call Sprint](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8) on make.fun.

## The call

After BTC crashed below $46,000 on a quantum scare — down ~13% in a day and ~19% in a week, with $3.6B of leveraged longs liquidated — and Friday's NFP printed -6,000 vs ~+90K expected (lifting Fed cut odds into the FOMC decision week), the program calls an oversold bounce off the exhausted flush:

> Bitcoin bounces to $49,600 by Monday: the quantum flush exhausted at $45,200, weak NFP lifts Fed cut odds, and $3.6B of liquidations cleared the sellers.

## How it works

`main.ts` (dependency-free, pure Node 22) computes the call at runtime from embedded market parameters — it does not hardcode the entry string:

- Crash leg: pre-crash high $56,800 → flush low $45,200 (a $11,600 leg).
- Target: the 38.2% Fibonacci retracement of that leg, $45,200 + 0.382 × $11,600 = $49,631.20, rounded to the nearest $100 → **$49,600**.
- Timeframe: by Monday — short and checkable.
- Signal: flush exhaustion at the low, weak NFP lifting Fed cut odds, and $3.6B of liquidations clearing out the sellers.

The program self-checks the gate (1–160 chars, single line, non-blank) and writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Output is deterministic: two runs produce byte-identical files.

## Run

```sh
node main.ts
cat /output/entry.txt
```
