import { chmodSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { FORBIDDEN_TOOL, listTools, locateGlot } from "../src/index.ts";

const toolsDoc = JSON.parse(
  readFileSync(new URL("../../../schema/tools.json", import.meta.url), "utf8"),
) as {
  tools: { name: string; inputSchema: { type: string; properties: object; required: string[] } }[];
};

describe("locateGlot", () => {
  it("prefers GLOT_BIN, then PATH in order", () => {
    const have = new Set(["/opt/glot/bin/glot", "/usr/bin/glot", "/x/glot"]);
    const exists = (f: string) => have.has(f);
    expect(locateGlot({ GLOT_BIN: "/x/glot", PATH: "/usr/bin" }, "linux", exists)).toBe("/x/glot");
    expect(locateGlot({ PATH: "/nope:/opt/glot/bin:/usr/bin" }, "linux", exists)).toBe(
      "/opt/glot/bin/glot",
    );
    expect(locateGlot({ GLOT_BIN: "/missing" }, "linux", exists)).toBeNull();
    expect(locateGlot({ PATH: "" }, "linux", exists)).toBeNull();
  });
});

describe("published tool list", () => {
  it("has no tool that can trade, deploy or touch an account", () => {
    expect(toolsDoc.tools.filter((t) => FORBIDDEN_TOOL.test(t.name))).toEqual([]);
  });

  it("gives every tool an object input schema whose required fields exist", () => {
    for (const t of toolsDoc.tools) {
      expect(t.inputSchema.type, t.name).toBe("object");
      for (const r of t.inputSchema.required)
        expect(Object.keys(t.inputSchema.properties)).toContain(r);
    }
  });
});

describe("listTools", () => {
  const fakeGlot = (tools: string[]) => {
    const dir = mkdtempSync(join(tmpdir(), "glot-mcp-"));
    const file = join(dir, "glot");
    const reply = JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      result: { tools: tools.map((name) => ({ name })) },
    });
    writeFileSync(
      file,
      `#!/usr/bin/env node\nprocess.stdin.once("data", () => { console.log(${JSON.stringify(reply)}); process.exit(0); });\n`,
    );
    chmodSync(file, 0o755);
    return file;
  };

  it("reads the tool names from a running server", async () => {
    const r = await listTools(fakeGlot(toolsDoc.tools.map((t) => t.name)));
    expect(r.tools).toEqual(toolsDoc.tools.map((t) => t.name));
    expect(r.forbidden).toEqual([]);
  });

  it("flags a server that offers a trading tool", async () => {
    const r = await listTools(fakeGlot(["compile_check", "place_order"]));
    expect(r.forbidden).toEqual(["place_order"]);
  });
});
