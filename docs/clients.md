# Connect an AI client

## Hosted server (beta)

A public hosted server runs at `https://studio-preview.tradeglot.com/api/mcp` (Streamable HTTP, stateless, no sign-in, rate limited). It serves the code tools only: `compile_check`, `convert_code` and `run_tests`. Backtests and edits need the local server.

```bash
claude mcp add --transport http glot-mcp https://studio-preview.tradeglot.com/api/mcp
```

For clients with a JSON config:

```json
{
  "mcpServers": {
    "glot-mcp": { "type": "http", "url": "https://studio-preview.tradeglot.com/api/mcp" }
  }
}
```

The source you send is processed to answer the call. Do not send code you are not allowed to share.

## Local server

The local server is the `glot` command line tool: `glot mcp` speaks MCP over stdio, one JSON message per line. The launcher in this repository (`glot-mcp`) finds the `glot` binary and starts it, so client configs stay the same on every machine.

> The `glot` tool is not publicly released yet. These steps apply once it is installed and on your `PATH` (or `GLOT_BIN` points at it).

## Claude Code

```bash
claude mcp add glot-mcp -- glot mcp
```

## VS Code

In your workspace, open `.vscode/mcp.json` and add `glot-mcp` to the top-level `servers` object. If this is your first server, use the complete example below:

```json
{
  "servers": {
    "glot-mcp": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@tradeglot/glot-mcp"]
    }
  }
}
```

VS Code runs the launcher through `npx`, so Node.js and the Glot binary must be available in the environment where the server runs. See the [VS Code MCP configuration reference](https://code.visualstudio.com/docs/agents/reference/mcp-configuration) for workspace configuration options.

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
