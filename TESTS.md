# Tests

Run everything: `npm test` (Vitest). CI also runs `npm run lint` and `npm run typecheck`.

## tests/engine.test.ts (cost engine, 9 tests)

| Test | What it covers |
|---|---|
| computes current monthly cost from per-token prices | Hand-calculated expected cost ($875) |
| lever savings add up exactly to total savings | Levers are non-negative and sum to current minus final (no double counting) |
| prices caching on the replacement model, not the one it replaced | Proves caching savings use the new model and would be overstated on the old one |
| never downgrades below the required quality tier | Frontier-required codegen only gets tier 3 alternatives |
| applies batch pricing only to the share that can wait | Zero batch share gives zero batch savings; no batch API means no batch savings |
| applies the committed discount last, as a flat 20% | Committed lever equals 20% of the remaining cost |
| does not route when the whole line has already been downgraded | Routing and downgrade never stack on the same traffic |
| reports an honest low verdict for tiny workloads | Under $50/month is flagged "low" |
| flags large savings for the Meterline offer | Over $1,000/month is flagged, annual = monthly x 12 |

## tests/intake.test.ts (LLM validation and abuse protection, 8 tests)

| Test | What it covers |
|---|---|
| accepts valid intake JSON and keeps the inferred markers | Happy path validation |
| rejects invalid data so the UI falls back to the manual form | Negative numbers, bad enums, out-of-range shares, empty lines, non-objects |
| replaces unknown model ids with a default and marks them inferred | Legacy model names from the LLM |
| marks the model as inferred in code when the user never named it | A guessed model is flagged by our code, not left to the LLM; a model the user named is not flagged |
| extracts JSON even when the model wraps it in prose or code fences | Parsing robustness |
| round-trips a report id and rejects garbage or unknown models | Share URL encoding and decoding |
| rate limits per key within the window | Per-IP limiter |
| stops spending once the daily cap is reached | Daily spend cap and next-day reset |

Total: 17 automated tests.
