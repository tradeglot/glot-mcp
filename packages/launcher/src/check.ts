// `glot-mcp --check`: starts `glot mcp`, asks tools/list, and returns the tool names.
import { spawn } from "node:child_process";
import { createInterface } from "node:readline";

/** Tools that would cross the trading boundary; the launcher refuses a server that has one. */
export const FORBIDDEN_TOOL =
  /order|deploy|(^|_)place(_|$)|_live|broker|account|withdraw|transfer/i;

export interface CheckResult {
  tools: string[];
  forbidden: string[];
}

export function listTools(glot: string, timeoutMs = 10_000): Promise<CheckResult> {
  return new Promise((resolve, reject) => {
    const child = spawn(glot, ["mcp"], { stdio: ["pipe", "pipe", "inherit"] });
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error(`no answer from ${glot} mcp within ${timeoutMs} ms`));
    }, timeoutMs);
    const lines = createInterface({ input: child.stdout });
    lines.once("line", (line) => {
      clearTimeout(timer);
      child.stdin.end();
      try {
        const msg = JSON.parse(line) as { result?: { tools?: { name: string }[] } };
        const tools = (msg.result?.tools ?? []).map((t) => t.name);
        resolve({ tools, forbidden: tools.filter((t) => FORBIDDEN_TOOL.test(t)) });
      } catch (e) {
        reject(new Error(`unexpected answer: ${line.slice(0, 200)} (${String(e)})`));
      }
    });
    child.on("error", (e) => {
      clearTimeout(timer);
      reject(e);
    });
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }) + "\n");
  });
}
