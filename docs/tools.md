# Tools

The Glot MCP server follows the stateless MCP revision 2026-07-28: no handshake is required and no session is kept. Context travels as explicit handles in tool arguments, so the same request gives the same answer from any server instance. The machine-readable list is [`schema/tools.json`](../schema/tools.json).

> **Draft.** Tool names and arguments may change before the first release.

## Served now (local server)

| Tool             | Input                                                                                                                                       | Output                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `compile_check`  | Glot source                                                                                                                                 | A `src:sha256:...` handle, diagnostics with `GLT-` codes, and the portability score (below)     |
| `apply_edit`     | Glot source and exact-text edits (`old` occurs once, `new` replaces it)                                                                     | The new source, checked, for the user to review. Nothing is saved                               |
| `convert_code`   | Pine Script v4/v5/v6 source, `from = "pine"`                                                                                                | Glot source and the conversion report (what converted exactly, approximately or not at all)     |
| `run_tests`      | Glot source, optionally `name` of one test                                                                                                  | Pass, fail or error per `test` block, with failure lines                                        |
| `start_backtest` | Glot strategy source, bars as CSV, a profile (capital, costs: `spread`, `slippage`, `commissionPct`, or `costs = "none"` stated explicitly) | A `bt_...` handle and a glot-report 1.0 document (in-sample and out-of-sample results together) |
| `get_backtest`   | A `bt_...` handle                                                                                                                           | The report again; a miss means this instance has not run it, so call `start_backtest` again     |

Errors come back as tool results with `isError: true`, so the model can read and fix them.

### `compile_check` result

```json
{
  "handle": "src:sha256:...",
  "ok": true,
  "diagnostics": [
    {
      "line": 3,
      "column": 1,
      "code": "GLT-W1101",
      "severity": "warning",
      "message": "portability score 55/100; to raise it: ...",
      "fix": "See the list of fixes in the portability score report"
    }
  ],
  "portability": {
    "score": 55,
    "missing": [
      {
        "id": "risk_sizing",
        "points": 30,
        "fix": "size with risk_pct(...) or equity_pct(...) instead of lots(...)"
      },
      {
        "id": "slippage_and_risk_block",
        "points": 15,
        "fix": "add a risk block and max_slippage (in the block or on every order)"
      }
    ]
  }
}
```

- Each diagnostic has `line`, `column`, `code`, `severity` (`error` or `warning`), `message` and `fix` (the suggested fix for the code).
- `ok` is `false` only when at least one diagnostic is an error; warnings alone keep `ok` true.
- `portability` is the portability score of a `strategy` or `expert` (spec §19): `score` from 0 to 100 and `missing`, the criteria not met, each with its `id`, the `points` it would add and a `fix`. Criteria ids: `risk_sizing`, `data_driven_sl_tp`, `canonical_symbols`, `explicit_time_zones`, `slippage_and_risk_block`, `no_compat`. It is `null` for other program kinds. A score below 80 also appears as warning `GLT-W1101`.

## Planned

| Tool                | Purpose                                                                     |
| ------------------- | --------------------------------------------------------------------------- |
| `explain_error`     | Explanation and a suggested fix for a `GLT-` code at a location             |
| `search_docs`       | Passages from the language spec and standard library                        |
| `explain_trade`     | Why a strategy entered or left a trade, from a recorded run the user shared |
| `portability_score` | The portability score of a package and the items to fix                     |

Long backtests and parameter searches will use the MCP Tasks extension (start, poll, fetch). Clients from earlier MCP revisions that send `initialize` are accepted; the server ignores session state.

## Handles

| Handle                              | Meaning                                                    |
| ----------------------------------- | ---------------------------------------------------------- |
| `src:sha256:...`                    | Exact source text                                          |
| `pkg:sha256:...@compiler-<version>` | A compiled package with the compiler version that built it |
| `bt_...`                            | A backtest run                                             |
| `ws_...`                            | A cloud workspace (hosted server, planned)                 |

## The boundary

- **No tool can place, change, confirm or cancel an order, deploy a strategy, or touch a broker account.** AI never places a real-money order on its own authority, and a language model is never in the tick-level decision loop. Future account tools will act only within the level each user grants per account (read, draft, approve each order, signed mandate), checked by TradeGlot outside the model, and never move funds.
- Edits are proposals: `apply_edit` returns text; the person decides whether to save it.
- The server never asks the client's model to generate content (no Sampling), and uses no Roots or Logging.
- The hosted server is in beta without sign-in and serves code tools only (`compile_check`, `convert_code`, `run_tests`). Later it will check a short-lived token with scopes `code.read`, `code.write`, `backtest.run`, `docs.read` on every request; no scope can trade.
