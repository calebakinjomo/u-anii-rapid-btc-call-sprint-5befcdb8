// Rapid BTC Call Sprint — u-anii-rapid-btc-call-sprint-5befcdb8
//
// Builds one committed BTC price call from embedded market parameters and
// writes it to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
//
// Market frame (Sat 2026-12-05, after the crash below $46,000):
//   - BTC flushed on a quantum scare (NSA/CISA + Big Tech post-quantum call),
//     down ~13% in a day and ~19% in a week.
//   - $3.6B of leveraged longs liquidated on the flush.
//   - Fri Dec 4 NFP printed -6,000 vs ~+90K expected, with prior months
//     revised down 78K: weak jobs data lifts Fed cut odds into the
//     FOMC decision week.
//   - The flush low is the level the call is built off: a bounce off an
//     exhausted flush, not a chase of the falling knife.
//
// The call: an oversold bounce toward the 38.2% Fibonacci retracement of
// the crash leg, by Monday. The target level is derived arithmetically
// from the crash high and low below — it is computed, not typed in.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- Embedded market parameters (the crash leg, USD) --------------------
const CRASH_HIGH = 56800; // pre-crash level: -19% in a week lands ~$46,000
const CRASH_LOW = 45200; // flush low, below $46,000
const RETRACEMENT = 0.382; // Fibonacci 38.2% retracement of the crash leg
const LIQUIDATIONS_BILLIONS = 3.6; // leveraged longs flushed out
const TIMEFRAME = "Monday"; // short, checkable: the first trading day

// --- Derive the target level --------------------------------------------
const crashLeg = CRASH_HIGH - CRASH_LOW; // 11,600
const rawTarget = CRASH_LOW + RETRACEMENT * crashLeg; // 49,631.2
// Round to the nearest $100 so the level reads like a real market level.
const target = Math.round(rawTarget / 100) * 100; // 49,600

// Guard: a bounce target must sit inside the crash leg — above the flush
// low it bounces from, below the pre-crash high it retraces toward.
// (Catches a bad RETRACEMENT or bad level before it becomes the entry.)
if (!Number.isFinite(target) || target <= CRASH_LOW || target >= CRASH_HIGH) {
  throw new Error(`target ${target} is outside the crash leg`);
}

// --- Format helpers ------------------------------------------------------
function usd(n: number): string {
  return "$" + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// --- Compose the single-line call ---------------------------------------
// One sentence: direction + level + timeframe + the signal behind it.
// No hedging in both directions, no filler, no fantasy number — the target
// is a modest retracement of a leg that just printed, not a new high.
const entry =
  `Bitcoin bounces to ${usd(target)} by ${TIMEFRAME}: ` +
  `the quantum flush exhausted at ${usd(CRASH_LOW)}, ` +
  `weak NFP lifts Fed cut odds, ` +
  `and ${usd(LIQUIDATIONS_BILLIONS)}B of liquidations cleared the sellers.`;

// --- Gate self-check (mirror of the competition gate) --------------------
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry is ${entry.length} chars, must be 1-160`);
}
if (entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

// --- Write ----------------------------------------------------------------
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
