# MCP registries and directories

Where the hosted Glot MCP server (beta) is listed, and how each listing is kept current.
Every listing points at the same public endpoint and says the same thing.

| Field             | Value                                                                                                |
| ----------------- | ---------------------------------------------------------------------------------------------------- |
| Name              | Glot MCP                                                                                             |
| Registry name     | `io.github.tradeglot/glot-mcp`                                                                       |
| Endpoint          | `https://studio-preview.tradeglot.com/api/mcp` (Streamable HTTP, no sign-in, rate limited)           |
| Tools             | `compile_check`, `convert_code`, `run_tests`                                                         |
| Short description | Check Glot trading code, convert Pine Script to Glot, run Glot tests. Code tools only, never trades. |
| Repository        | `https://github.com/tradeglot/glot-mcp`                                                              |
| Icon              | `https://tradeglot.com/assets/icon-1024.png`                                                         |
| Category / tags   | Developer tools, finance; `trading`, `pine-script`, `code-conversion`, `glot`                        |

Long description (for directories that ask for one):

> Glot MCP lets AI assistants work with Glot, a deterministic trading language by TradeGlot.
> The hosted beta server checks Glot source and returns diagnostics, converts Pine Script v4, v5 and v6 to Glot
> with a conversion report, and runs the `test` blocks of a Glot program. It needs no account or API key.
> It has no trading tools: it cannot place, change or cancel orders or touch a broker account.
> Glot is in development, and the server may change before 1.0. Trading involves risk of loss.

## TradeGlot MCP (hub)

The hub has its own public repository, [tradeglot/mcp-hub](https://github.com/tradeglot/mcp-hub), which holds its registry entry and publish workflow.

| Field             | Value                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------------- |
| Registry name     | `io.github.tradeglot/mcp-hub`                                                                       |
| Endpoint          | `https://mcp.tradeglot.com/mcp` (Streamable HTTP, sign in with a TradeGlot account over OAuth)      |
| Tools             | The Glot code tools as `glot_*`; read-only analytics appear only for partners the person has linked |
| Short description | Glot code tools and the market analytics you link, with your TradeGlot account. Never trades.       |

Listings of the hub never name a partner; partner tools are shown only to people who linked that partner.

## Listings

| Directory                                                               | How                                                                                               | Kept current by                                   |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| [Official MCP Registry](https://registry.modelcontextprotocol.io/)      | [`server.json`](../server.json), published by the `publish-mcp-registry` workflow                 | Bump `version` in `server.json`, run the workflow |
| ~~[Smithery](https://smithery.ai/new)~~ (no longer accepts new servers) | "External URL" with the endpoint above; discovery works without credentials                       | Smithery rescans the endpoint                     |
| ~~[mcp.so](https://mcp.so/submit)~~ (paid only in practice)             | Type "Remote Server", repository URL and the endpoint (free submission)                           | Edit the listing on mcp.so                        |
| [LobeHub](https://lobehub.com/mcp/tradeglot-glot-mcp)                   | Market CLI (`npx @lobehub/market-cli`): sign in, link GitHub (read-only), publish this repository | Edit on LobeHub                                   |
| [mcpservers.org](https://mcpservers.org/submit)                         | Free form, no sign-in; remote URL and registry name                                               | Edit by email to the site                         |
| [M8ven](https://m8ven.ai/mcp/tradeglot/glot-mcp)                        | Verified listing of this repository                                                               | M8ven GitHub App                                  |
| [mcprush](https://mcprush.com/to/tradeglot-glot-mcp)                    | Listing with a tool-list grade; the README shows its badge                                        | mcprush                                           |

Directories that read the official registry (for example PulseMCP and the GitHub MCP registry) pick the
server up from there. Glama indexes public repositories by itself.

## Publishing a new version to the official registry

1. Change `server.json` (each publish needs a new `version`) and check it: `mcp-publisher validate`.
2. Merge to `main`.
3. Run the workflow: Actions > `publish-mcp-registry` > Run workflow (on `main`).

The workflow signs in with GitHub OIDC, which proves the `io.github.tradeglot` namespace; no token is stored.

## Rules for every listing

- List only the code tools above. Never list or describe a tool that trades, deploys or reads accounts.
- Say "beta" and "in development"; no performance or profit claims.
- Contact for directories: the public address on tradeglot.com.
