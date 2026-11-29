/// <reference types="node" />
import { execFileSync, spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";

const ROOT = join(import.meta.dirname, "../..");

// biome-ignore lint/suspicious/noExplicitAny: respostas JSON-RPC são dados soltos, conferidos pelos expects
type Json = any;
type Reply = { result?: Json; error?: Json };

/** Fala JSON-RPC com o servidor MCP por stdio e devolve as respostas por id. */
function rpc(messages: object[]): Promise<Record<number, Reply>> {
  return new Promise((resolve, reject) => {
    const p = spawn(process.execPath, [join(ROOT, "mcp/server.mjs")], { cwd: ROOT });
    let out = "";
    p.stdout.on("data", (d: Buffer) => {
      out += d;
    });
    p.on("error", reject);
    p.on("close", () => {
      const byId: Record<number, Reply> = {};
      for (const line of out.split("\n").filter(Boolean)) {
        const m = JSON.parse(line);
        byId[m.id] = m;
      }
      resolve(byId);
    });
    p.stdin.end(`${messages.map((m) => JSON.stringify({ jsonrpc: "2.0", ...m })).join("\n")}\n`);
  });
}

const call = (id: number, name: string, args: object) => ({
  id,
  method: "tools/call",
  params: { name, arguments: args },
});

describe("servidor MCP", () => {
  beforeAll(() => {
    execFileSync(process.execPath, [join(ROOT, "scripts/build-registry.mjs")], { cwd: ROOT });
  }, 60_000);

  it("gera o catálogo com props reais e exemplos", () => {
    const reg = JSON.parse(readFileSync(join(ROOT, "dist/registry.json"), "utf8"));
    expect(reg.components.length).toBeGreaterThan(90);
    const dp = reg.components.find((c: { name: string }) => c.name === "DatePicker");
    expect(dp.group).toBe("Formulários");
    expect(dp.props.filter((p: { required: boolean }) => p.required).map((p: { name: string }) => p.name)).toEqual(
      expect.arrayContaining(["label", "value", "onChange"]),
    );
    expect(dp.example).toContain('import { DatePicker } from "@juninmd/sonido";');
    expect(reg.themes).toHaveLength(8);
  });

  it("responde initialize, tools/list e as ferramentas", async () => {
    const r = await rpc([
      { id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {} } },
      { method: "notifications/initialized" },
      { id: 2, method: "tools/list" },
      call(3, "get_component", { name: "combobox" }),
      call(4, "search_components", { query: "pix" }),
      call(5, "validate_usage", { code: 'import { Combobox, Nada } from "@juninmd/sonido";\n<Combobox label="UF" />' }),
      call(6, "get_component", { name: "Botao" }),
      call(7, "get_tokens", { theme: "light", filter: "--sn-color-accent" }),
      { id: 8, method: "nao/existe" },
      call(9, "list_blocks", {}),
      call(10, "get_block", { name: "checkout-pix" }),
      { id: 11, method: "resources/read", params: { uri: "sonido://block/login" } },
      call(12, "get_guidelines", {}),
      call(13, "review_ui", { code: '<div style={{ display: "flex", gap: 14 }}><button>ok</button></div>' }),
      call(14, "review_ui", { code: ".a { transition: all 200ms; }", filename: "a.css" }),
      call(15, "review_ui", { code: '<Stack gap="md"><Button>ok</Button></Stack>' }),
    ]);
    expect(r[1].result.serverInfo.name).toBe("sonido");
    expect(r[2].result.tools.map((t: { name: string }) => t.name)).toEqual([
      "list_components",
      "get_component",
      "search_components",
      "get_tokens",
      "list_blocks",
      "get_block",
      "create_theme",
      "validate_usage",
      "get_guidelines",
      "review_ui",
    ]);
    expect(r[3].result.content[0].text).toContain("- options: ComboboxOption[]");
    expect(r[4].result.content[0].text).toContain("PixCard");
    const v = r[5].result.content[0].text;
    expect(v).toContain('"Nada" não é exportado');
    expect(v).toContain('sem a prop obrigatória "options"');
    expect(r[6].result.isError).toBe(true);
    expect(r[7].result.content[0].text).toMatch(/^--sn-color-accent: #/);
    expect(r[8].error.code).toBe(-32601);
    expect(r[9].result.content[0].text).toContain("npx @juninmd/sonido add");
    const block = r[10].result.content[0].text;
    expect(block).toContain("export function CheckoutPix(");
    expect(block).toContain("## icons.tsx");
    expect(r[11].result.contents[0].text).toContain("export function Login(");
    expect(r[12].result.content[0].text).toContain("# Regras de UI do Sonido");
    const ui = r[13].result.content[0].text;
    expect(ui).toContain("spacing-scale");
    expect(ui).toContain("button-type");
    expect(r[14].result.content[0].text).toContain("transition-all");
    expect(r[15].result.content[0].text).toBe("Nenhum problema de UI encontrado.");
  });
});
