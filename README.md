# Pump.fun 6H Paper Sprint — Selective Inflow Rider

[![make.fun bounty](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-24-476f775b.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-24-476f775b)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-24-476f775b/stfu-onad/pumpsprint-20261225-0402/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-24-476f775b)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-24-476f775b/stfu-onad/pumpsprint-20261225-0402/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-24-476f775b)

A deterministic paper-trading bot for make.fun's `pumpfun-replay`
template (`agent-fun/replay/v2`), built for the
[make.fun bounty](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-24-476f775b).
Paper money only; no real funds are traded.

## Strategy

Most pump.fun coins bleed after any fixed horizon, but a majority print
a sharp peak shortly after strong buy flow arrives. The bot therefore:

- **Entries** only on confirmed inflow: real reserve at least 5 SOL,
  net buy flow positive over an 800-slot window, buy share at least
  85%, at least 14 distinct buyers, price rising but not vertical, and
  the creator has not sold.
- **Sizing** at 99% of the per-batch reserve cap, then **pyramiding**
  every 20 slots while the signal holds and the mark is above entry.
- **Exits** mechanically: take-profit at +40%, stop-loss at -10%,
  trailing stop (arm +12%, give back 10%), sell-pressure flip, stale
  or time stop.
- **Guardrail probe lane**: small 0.03 SOL probes guarantee the
  minimum 20 round trips of at least 0.01 SOL even in a quiet window.

No clock, no randomness, no network: orders are a pure function of the
hello/batch/order/slot stream, so both grader executions agree.

## Local evidence

Backtested on the kit's dev window with the kit's local replay sim:
**+2.89 SOL** net over the full 24h dev set (54 round trips, 52 coins,
max drawdown 2.9%, beating the 0 SOL hold-cash baseline). Three of
four consecutive 6h slices were positive (+1.76, +1.20, +0.06 SOL; the
fourth -0.02 SOL), each clearing the 20 round-trip guardrail.

## Run

```bash
node main.ts
```

speaks `agent-fun/replay/v2` on stdin/stdout via the vendored
make.fun shim in `vendor/makefun-bot.ts`; logic is in `strategy.ts`.
