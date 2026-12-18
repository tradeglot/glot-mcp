# Privacy

This policy covers the Glot MCP server: the hosted endpoint `https://studio-preview.tradeglot.com/api/mcp` and the local `glot mcp` server started by the launcher in this repository. The TradeGlot privacy policy applies too: <https://tradeglot.com/privacy/>.

## Hosted endpoint

- No account and no sign-in. The endpoint asks for no personal data.
- The source code you send is processed only to answer that call. Each request runs in a fresh instance, and the endpoint does not save your code, its results or the tool arguments.
- The endpoint is hosted on Cloudflare, which handles your IP address to deliver the response and to apply a per-visitor rate limit.
- Do not send code you are not allowed to share.

## Local server

`glot mcp` runs on your own computer over stdio. It sends nothing to TradeGlot; the launcher only finds and starts the `glot` tool.

## Contact

Questions or requests: contact@tradeglot.com. Security problems: see [SECURITY.md](SECURITY.md).
