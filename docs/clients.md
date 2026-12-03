# Connect an AI client

The local server is the `glot` command line tool: `glot mcp` speaks MCP over stdio, one JSON message per line. The launcher in this repository (`glot-mcp`) finds the `glot` binary and starts it, so client configs stay the same on every machine.

> The `glot` tool is not publicly released yet. These steps apply once it is installed and on your `PATH` (or `GLOT_BIN` points at it).

## Claude Code

```bash
claude mcp add glot-mcp -- glot mcp
```

## Clients with a JSON config (Cursor, Claude Desktop, others)

```json
{
  "mcpServers": {
    "glot-mcp": { "command": "glot", "args": ["mcp"] }
  }
}
```

With the launcher instead of a direct path:

```json
{
  "mcpServers": {
    "glot-mcp": { "command": "npx", "args": ["@tradeglot/glot-mcp"] }
  }
}
```

## Check the setup

```bash
npx @tradeglot/glot-mcp --check
```

prints which `glot` binary was found and the tools it serves.
