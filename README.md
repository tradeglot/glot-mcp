<!-- tradeglot:header -->
<div align="center">

# Glot MCP

**Lets AI assistants check, edit, convert and backtest Glot code with the real Glot tools, and never trade.**

[![Status](https://img.shields.io/badge/status-in%20development-lightgrey)](#status)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue)](LICENSE)
[![Part of TradeGlot](https://img.shields.io/badge/part%20of-TradeGlot-0b1f3a)](https://github.com/tradeglot)
[![M8ven Score](https://m8ven.ai/badge/mcp/tradeglot/glot-mcp)](https://m8ven.ai/mcp/tradeglot/glot-mcp?s=readme)

[![Glot MCP server](https://mcprush.com/badge/tradeglot-glot-mcp/card.svg)](https://mcprush.com/to/tradeglot-glot-mcp?ref=badge)

[Language spec](https://github.com/tradeglot/glot-spec) · [All repositories](https://github.com/tradeglot) · [tradeglot.com](https://tradeglot.com)

</div>
<!-- /tradeglot:header -->

Lets AI assistants (Claude, Cursor, Copilot and other MCP clients) use the real Glot tools: check code, propose edits, convert Pine Script, and run honest backtests. Skills in `glot-skills` show the AI how; this server does the real thing.

<a id="status"></a>

> **Status: in development.** Glot is not released yet. A public hosted server (beta) is live at `https://studio-preview.tradeglot.com/api/mcp` with the code tools `compile_check`, `convert_code` and `run_tests`. The full local server ships inside the `glot` command line tool (`glot mcp`), which is not publicly available yet.

## What the AI can do

| Tool                             | Does                                                                                                               |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `compile_check`                  | Check Glot source; return diagnostics with `GLT-` codes, severity and fix, and the portability score               |
| `apply_edit`                     | Apply exact-text edits and return the checked result for the person to review; nothing is saved                    |
| `convert_code`                   | Convert Pine Script v4/v5/v6 to Glot, with a conversion report                                                     |
| `run_tests`                      | Run the `test` blocks of Glot source (all, or one by name)                                                         |
| `start_backtest`, `get_backtest` | Backtest a strategy on CSV bars; costs must be stated; the report always holds in-sample and out-of-sample results |

Prompts: `convert-pine-to-glot`, `fix-glot-errors`, `write-glot-test`. Read-only guides: `glot://guide/write-code`, `glot://guide/fix-errors`, `glot://guide/convert-pine`.

Details, planned tools and handles: [docs/tools.md](docs/tools.md). Machine-readable list: [schema/tools.json](schema/tools.json).

**The boundary:** no tool can place, change, confirm or cancel an order, deploy a strategy or touch a broker account. AI never places a real-money order on its own authority, and a language model is never in the tick-level decision loop. Future account tools will act only within the level each user grants per account (read, draft, approve each order, signed mandate), checked by TradeGlot outside the model, and never move funds.

## Connect a client

Hosted server (beta, no install, code tools only):

```bash
claude mcp add --transport http glot-mcp https://studio-preview.tradeglot.com/api/mcp
```

Local server, once the `glot` tool is installed:

```bash
claude mcp add glot-mcp -- glot mcp
```

Other clients and the launcher: [docs/clients.md](docs/clients.md).

## What is in this repository

| Path                                     | Content                                                                                                                   |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| [`docs/`](docs/)                         | Tools, handles, the trading boundary, client setup                                                                        |
| [`server.json`](server.json)             | Listing for the official MCP Registry; where else it is listed: [docs/registries.md](docs/registries.md)                  |
| [`schema/tools.json`](schema/tools.json) | The tools the local server serves (names, descriptions, input schemas)                                                    |
| [`packages/launcher`](packages/launcher) | `@tradeglot/glot-mcp`: finds `glot` and starts the server; `--check` lists tools and refuses a server with a trading tool |
| [`PRIVACY.md`](PRIVACY.md)               | What the hosted endpoint and the local server do with your data                                                           |

The server itself is part of the Glot tools; this repository holds the open interface, documentation and launcher.

## Develop

```bash
pnpm install
just check
```

License: Apache 2.0. Contributions need a signed [CLA](CLA.md); see [CONTRIBUTING.md](CONTRIBUTING.md). Names and logos: [TRADEMARKS.md](TRADEMARKS.md).

Backtests describe the past and do not predict future results. Trading involves risk of loss.

<!-- tradeglot:footer -->

## Part of the Glot language project

Glot is the trading language of [TradeGlot](https://tradeglot.com), the platform that connects traders' accounts, code and AI tools in one place. Glot brings Pine Script and MQL ideas into one deterministic, AI-friendly language; try it in [Glot Studio (Beta)](https://studio-preview.tradeglot.com/). Everything here is in development and may change before 1.0.

<details>
<summary>All open repositories</summary>

| Area                   | Repository                                                                    | What it is                                         |
| ---------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------- |
| Language and standards | [glot-spec](https://github.com/tradeglot/glot-spec)                           | The language specification and grammar             |
|                        | [tgs](https://github.com/tradeglot/tgs)                                       | TradeGlot Standards and conformance suites         |
| Formats and protocols  | [glot-engine-protocol](https://github.com/tradeglot/glot-engine-protocol)     | Front end to engine protocol and TypeScript client |
|                        | [glot-report-schema](https://github.com/tradeglot/glot-report-schema)         | Backtest report format and validator               |
|                        | [glot-candle-format](https://github.com/tradeglot/glot-candle-format)         | Market data format and Python library              |
| Building blocks        | [glot-charts](https://github.com/tradeglot/glot-charts)                       | Financial chart library for the web                |
|                        | [glot-extension-api](https://github.com/tradeglot/glot-extension-api)         | API for Glot Studio extensions                     |
|                        | [glot-extension-samples](https://github.com/tradeglot/glot-extension-samples) | Sample extensions                                  |
|                        | [glot-studio](https://github.com/tradeglot/glot-studio)                       | Open web IDE for Glot                              |
|                        | [glot-sdk](https://github.com/tradeglot/glot-sdk)                             | TypeScript, Python and Go SDKs                     |
| AI and learning        | **glot-mcp** (this repository)                                                | MCP server interface for AI assistants             |
|                        | [mcp-hub](https://github.com/tradeglot/mcp-hub)                               | Hosted TradeGlot MCP server: setup and tools       |
|                        | [glot-skills](https://github.com/tradeglot/glot-skills)                       | Agent Skills for writing Glot                      |
|                        | [glot-examples](https://github.com/tradeglot/glot-examples)                   | Sample indicators and strategies                   |
|                        | [vscode-glot](https://github.com/tradeglot/vscode-glot)                       | VS Code extension                                  |

</details>
<!-- /tradeglot:footer -->
