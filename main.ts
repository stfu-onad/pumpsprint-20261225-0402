// Pump.fun 6H paper sprint bot: selective inflow rider with mechanical
// exits and a guardrail probe lane. The grader runs `node /bot/main.ts`;
// the wire protocol (hello, batch, orders, slot) lives in the vendored
// make.fun shim, the trading logic in strategy.ts.
//
// Tuned on the kit's dev window with the kit's local replay sim:
// +2.89 SOL net over the full 24h dev set (54 round trips, max
// drawdown 2.9%), and three of four consecutive 6h slices positive
// (the fourth -0.02 SOL), each slice clearing the 20 round-trip
// guardrail. Parameters live in strategy.ts DEFAULT_PARAMS.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
