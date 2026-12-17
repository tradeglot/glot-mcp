# glot-mcp: rules for AI agents and developers

Open side of the Glot MCP server: tool list, docs, client setup and the `glot-mcp` launcher. The server itself runs inside the `glot` tool (`glot mcp`, stdio, stateless MCP 2026-07-28).

## Commands

| Task                        | Command                                                                              |
| --------------------------- | ------------------------------------------------------------------------------------ |
| Check before reporting done | `just check` (format, lint, typecheck, tests of changed packages, repository checks) |
| Test the launcher           | `pnpm --filter @tradeglot/glot-mcp test`                                             |
| Try against a real binary   | `GLOT_BIN=path/to/glot node packages/launcher/src/cli.ts --check`                    |

## Module map

| Path                | Responsibility                                                                                                                          | May depend on |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `schema/tools.json` | Tools the server serves; update it from `tools/list` when the server changes                                                            | none          |
| `docs/`             | Tools, handles, boundary, client setup, registry listings                                                                               | none          |
| `server.json`       | Official MCP Registry entry for the hosted endpoint (`registry/` holds the hub entry); publish with the `publish-mcp-registry` workflow | none          |
| `packages/launcher` | Locate `glot`, start `glot mcp`, `--check`                                                                                              | none          |

## Rules

- Never add or document a tool that places, changes, confirms or cancels orders, deploys, or touches broker accounts.
- Edits are proposals the person reviews; no tool saves files on its own.
- Backtest tools require stated costs and return both segments.
- Public repository rules: no internal paths, records or plan details (`python3 scripts/check_public.py`).
- Files under 400 lines; functions under ~80 lines. Docs, comments and commits in US English.
