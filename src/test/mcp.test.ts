/// <reference types="node" />
import { execFileSync, spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";

const ROOT = join(import.meta.dirname, "../..");

// biome-ignore lint/suspicious/noExplicitAny: respostas JSON-RPC são dados soltos, conferidos pelos expects
type Json = any;
type Reply = { result?: Json; error?: Json };

/** Fala JSON-RPC com o servidor MCP por stdio e devolve as respostas por id. */
function rpc(messages: (object | null)[]): Promise<Record<number, Reply>> {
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
    // Array e null seguem crus: são as mensagens malformadas que o servidor precisa aguentar.
    const line = (m: object | null) => JSON.stringify(m && !Array.isArray(m) ? { jsonrpc: "2.0", ...m } : m);
    p.stdin.end(`${messages.map(line).join("\n")}\n`);
  });
}

const call = (id: number, name: string, args: object) => ({
  id,
  method: "tools/call",
  params: { name, arguments: args },
});

describe("servidor MCP", () => {
  beforeAll(() => {
    execFileSync(process.execPath, [join(ROOT, "scripts/build-tokens.mjs")], { cwd: ROOT });
    execFileSync(process.execPath, [join(ROOT, "scripts/build-registry.mjs")], { cwd: ROOT });
  }, 60_000);

  it("gera o catálogo com 100% dos componentes documentados, cssImport, slots e vínculos compostos", () => {
    const reg = JSON.parse(readFileSync(join(ROOT, "dist/registry.json"), "utf8"));
    expect(reg.components.length).toBeGreaterThan(200);
    expect(reg.components.filter((c: { description?: string }) => !c.description?.trim())).toEqual([]);
    expect(reg.density).toEqual(["compact", "comfortable", "spacious"]);
    expect(reg.tailwind).toBe('@import "@juninmd/sonido/tailwind.css";');
    const dp = reg.components.find((c: { name: string }) => c.name === "DatePicker");
    expect(dp.group).toBe("Formulários");
    expect(dp.cssImport).toBe('import "@juninmd/sonido/css/DatePicker.css";');
    expect(dp.slots).toContain("date-picker");
    expect(dp.props.filter((p: { required: boolean }) => p.required).map((p: { name: string }) => p.name)).toEqual(
      expect.arrayContaining(["label", "value", "onChange"]),
    );
    expect(dp.example).toContain('import { DatePicker } from "@juninmd/sonido";');
    const card = reg.components.find((c: { name: string }) => c.name === "Card");
    expect(card.subcomponents).toContain("CardHeader");
    const cardHeader = reg.components.find((c: { name: string }) => c.name === "CardHeader");
    expect(cardHeader.parent).toBe("Card");
    expect(reg.themes).toHaveLength(10);
  });

  it("responde initialize, tools/list, prompts, resources e ferramentas enriquecidas", async () => {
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
      call(16, "search_components", { query: "modal" }),
      call(17, "search_components", { query: "2fa" }),
      call(18, "search_components", { query: "snackbar" }),
      call(19, "search_components", { query: "clipboard" }),
      call(20, "get_tailwind_setup", { filter: "sn-compact" }),
      { id: 21, method: "prompts/list" },
      {
        id: 22,
        method: "prompts/get",
        params: { name: "setup-tailwind-v4", arguments: { theme: "aurora", density: "compact" } },
      },
      { id: 23, method: "resources/read", params: { uri: "sonido://tailwind" } },
      { id: 24, method: "resources/read", params: { uri: "sonido://llms-full" } },
      call(25, "validate_usage", {
        code: 'import { Button } from "@juninmd/sonido";\nimport "@juninmd/sonido/css/base.css";\n<div data-density="tiny"><Button className="bg-[#ff0000]">Ok</Button></div>',
      }),
    ]);
    expect(r[1].result.serverInfo.name).toBe("sonido");
    expect(r[1].result.capabilities.prompts).toEqual({});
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
      "get_tailwind_setup",
    ]);
    expect(r[2].result.tools[0].annotations).toMatchObject({ readOnlyHint: true, idempotentHint: true });
    expect(r[3].result.content[0].text).toContain("- options: ComboboxOption[]");
    expect(r[3].result.content[0].text).toContain('CSS por componente: `import "@juninmd/sonido/css/Combobox.css";`');
    expect(r[3].result.content[0].text).toContain("Slots (data-slot): combobox");
    expect(r[4].result.content[0].text).toContain("PixCard");
    const v = r[5].result.content[0].text;
    expect(v).toContain('"Nada" não é exportado');
    expect(v).toContain('sem a prop obrigatória "options"');
    expect(r[6].result.isError).toBe(true);
    expect(r[7].result.content[0].text).toMatch(/^--sn-color-accent: oklch\(/);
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
    expect(r[16].result.content[0].text).toContain("Dialog");
    expect(r[17].result.content[0].text).toContain("InputOTP");
    expect(r[18].result.content[0].text).toContain("Toast");
    expect(r[19].result.content[0].text).toContain("CopyField");
    expect(r[20].result.content[0].text).toContain("@custom-variant sn-compact");
    expect(r[21].result.prompts.map((p: { name: string }) => p.name)).toEqual([
      "build-screen",
      "setup-tailwind-v4",
      "audit-accessibility",
    ]);
    expect(r[22].result.messages[0].content.text).toContain('data-density="compact"');
    expect(r[23].result.contents[0].text).toContain("@theme inline");
    expect(r[24].result.contents[0].text).toContain("## Guia de escolha rápida");
    const v25 = r[25].result.content[0].text;
    expect(v25).not.toContain("styles.css");
    expect(v25).toContain('data-density="tiny"');
    expect(v25).toContain("Cor hex arbitrária no Tailwind");
  });

  it("validate_usage ignora texto de strings e expressões ao procurar props desconhecidas", async () => {
    const r = await rpc([
      call(1, "validate_usage", {
        code: 'import { Button } from "@juninmd/sonido";\nimport "@juninmd/sonido/styles.css";\n<Button title="Pague com Pix agora" onClick={() => go("Pix agora", { x: 1 })}>Pagar</Button>',
      }),
      call(2, "validate_usage", {
        code: 'import { Button } from "@juninmd/sonido";\nimport "@juninmd/sonido/styles.css";\n<Button label="Pague com Pix agora">Pagar</Button>',
      }),
    ]);
    expect(r[1].result.content[0].text).toBe("Nenhum problema encontrado.");
    const v = r[2].result.content[0].text;
    expect(v).toContain('<Button> não declara a prop "label"');
    expect(v).not.toContain('"com"');
    expect(v).not.toContain('"Pix"');
  });

  it("create_theme recusa accent que não é hex de 3 ou 6 dígitos e gera tema para hex válido", () => {
    const temLib = existsSync(join(ROOT, "dist/theme.js"));
    return rpc([
      call(1, "create_theme", { accent: "azul" }),
      call(2, "create_theme", { accent: "#12345" }),
      call(3, "create_theme", { accent: "#1234567" }),
      ...(temLib ? [call(4, "create_theme", { accent: "#0ea5e9" }), call(5, "create_theme", { accent: "abc" })] : []),
    ]).then((r) => {
      expect(r[1].result.isError).toBe(true);
      expect(r[1].result.content[0].text).toContain('Recebido: "azul"');
      expect(r[2].result.isError).toBe(true);
      expect(r[3].result.isError).toBe(true);
      if (!temLib) return;
      expect(r[4].result.isError).toBeUndefined();
      expect(r[4].result.content[0].text).toContain('[data-theme="minha-marca"]');
      expect(r[5].result.isError).toBeUndefined();
    });
  }, 180_000);

  it("create_theme rejeita name/mode com injeção e aceita slug válido", async () => {
    const temLib = existsSync(join(ROOT, "dist/theme.js"));
    const r = await rpc([
      call(1, "create_theme", { accent: "#0ea5e9", name: 'x"; export const pwned=1; //' }),
      call(2, "create_theme", { accent: "#0ea5e9", name: 'x" onload="alert(1)' }),
      call(3, "create_theme", { accent: "#0ea5e9", name: "Minha Marca" }),
      call(4, "create_theme", { accent: "#0ea5e9", name: "" }),
      call(5, "create_theme", { accent: "#0ea5e9", mode: 'dark"; } pwned { x: 1; //' }),
      ...(temLib ? [call(6, "create_theme", { accent: "#0ea5e9", name: "oceano-profundo" })] : []),
    ]);
    for (const id of [1, 2, 3, 4]) {
      expect(r[id].result.isError).toBe(true);
      expect(r[id].result.content[0].text).toContain("minha-marca");
      expect(r[id].result.content[0].text).not.toContain("data-theme=");
    }
    expect(r[5].result.isError).toBe(true);
    expect(r[5].result.content[0].text).toContain('mode deve ser "dark" ou "light"');
    if (!temLib) return;
    expect(r[6].result.isError).toBeUndefined();
    expect(r[6].result.content[0].text).toContain('[data-theme="oceano-profundo"]');
    expect(r[6].result.content[0].text).not.toContain("pwned");
  }, 60_000);

  it("get_tokens recusa tema inexistente em vez de cair nos tokens do dark", async () => {
    const r = await rpc([
      call(1, "get_tokens", { theme: "nao-existe" }),
      call(2, "get_tokens", { theme: "dark", filter: "--sn-color-accent" }),
      call(3, "get_tokens", { theme: "aurora", filter: "--sn-color-accent" }),
    ]);
    expect(r[1].result.isError).toBe(true);
    expect(r[1].result.content[0].text).toContain('Tema "nao-existe" não existe');
    expect(r[1].result.content[0].text).toContain("aurora");
    expect(r[2].result.isError).toBeUndefined();
    expect(r[2].result.content[0].text).toMatch(/^--sn-color-accent: oklch\(/);
    expect(r[3].result.isError).toBeUndefined();
  });

  it("mensagem malformada recebe erro e o servidor continua de pé", async () => {
    const r = await rpc([
      null,
      [],
      { id: 1, method: "resources/read" },
      { id: 2, method: "tools/call", params: { name: "list_components", arguments: null } },
      call(3, "get_component", {}),
      { id: 4, method: "ping" },
    ]);
    // JSON-RPC responde a requisição inválida com id nulo.
    expect((r as Record<string, Reply>).null.error.code).toBe(-32600);
    expect(r[1].error.code).toBe(-32602);
    expect(r[2].result.isError).toBeUndefined();
    expect(r[3].result.content[0].text).toContain("Informe o nome do componente");
    expect(r[4].result).toEqual({});
  });
});
