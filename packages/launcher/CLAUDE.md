# @tradeglot/glot-mcp (launcher)

Command `glot-mcp`: finds the `glot` binary (GLOT_BIN, then PATH) and starts `glot mcp` over stdio; `--check` lists the tools and refuses a server with a trading tool.

- Public entry: `src/index.ts` (`locateGlot`, `listTools`, `FORBIDDEN_TOOL`); command: `src/cli.ts` (runs on Node >= 22.18 with type stripping, so imports keep `.ts` and no enums or parameter properties)
- Tests also check `schema/tools.json` (no trading tools; required fields exist)
- Test: `pnpm --filter @tradeglot/glot-mcp test`
- Depends on: nothing at run time.
