#!/usr/bin/env node
// glot-mcp: start the local Glot MCP server over stdio, or check the setup with --check.
import { spawn } from "node:child_process";
import { listTools } from "./check.ts";
import { locateGlot } from "./locate.ts";

const HELP = `glot-mcp: start the local Glot MCP server for an AI client (stdio).

Usage:
  glot-mcp            start "glot mcp" with this process's stdin and stdout
  glot-mcp --check    show which glot binary is used and the tools it serves

The glot binary comes from GLOT_BIN, or from PATH.`;

async function main(args: string[]): Promise<number> {
  if (args.includes("--help") || args.includes("-h")) {
    console.log(HELP);
    return 0;
  }
  const glot = locateGlot(process.env);
  if (!glot) {
    console.error("glot-mcp: no glot binary found. Install the Glot tools or set GLOT_BIN.");
    return 2;
  }
  if (args.includes("--check")) {
    const { tools, forbidden } = await listTools(glot);
    console.log(`glot binary: ${glot}`);
    console.log(`tools: ${tools.join(", ") || "(none)"}`);
    if (forbidden.length) {
      console.error(`refusing: tools that cross the trading boundary: ${forbidden.join(", ")}`);
      return 1;
    }
    return 0;
  }
  const child = spawn(glot, ["mcp"], { stdio: "inherit" });
  return new Promise((resolve) => child.on("exit", (code) => resolve(code ?? 1)));
}

main(process.argv.slice(2)).then(
  (code) => process.exit(code),
  (e: unknown) => {
    console.error(`glot-mcp: ${e instanceof Error ? e.message : String(e)}`);
    process.exit(1);
  },
);
