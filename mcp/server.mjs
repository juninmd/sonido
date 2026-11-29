#!/usr/bin/env node
// Servidor MCP do Sonido (stdio, JSON-RPC 2.0, sem dependências).
// Dá a agentes (Claude, Cursor, Copilot...) o catálogo real do pacote: componentes, props,
// exemplos, tokens, temas e uma checagem de uso. Rode: npx -y -p @juninmd/sonido sonido-mcp
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";
import { formatFindings, lintSource } from "../cli/lint.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const REGISTRY = process.env.SONIDO_REGISTRY ?? join(here, "../dist/registry.json");
if (!existsSync(REGISTRY)) {
  process.stderr.write(`sonido-mcp: ${REGISTRY} não existe. Rode "npm run build" no repositório.\n`);
  process.exit(1);
}
const reg = JSON.parse(readFileSync(REGISTRY, "utf8"));
const byName = new Map(reg.components.map((c) => [c.name.toLowerCase(), c]));
const themeLib = join(here, "../dist/theme.js");
const BLOCKS = join(here, "../blocks");
const blocks = existsSync(join(BLOCKS, "blocks.json"))
  ? JSON.parse(readFileSync(join(BLOCKS, "blocks.json"), "utf8"))
  : { blocks: [], shared: [] };

const fold = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

function find(name) {
  const c = byName.get(fold(name));
  if (c) return c;
  const near = reg.components.filter((x) => fold(x.name).includes(fold(name))).map((x) => x.name);
  throw new Error(`Componente "${name}" não existe.${near.length ? ` Talvez: ${near.join(", ")}.` : ""}`);
}

function propsTable(c) {
  return c.props
    .map((p) => `- ${p.name}${p.required ? "" : "?"}: ${p.type}${p.description ? ` — ${p.description}` : ""}`)
    .join("\n");
}

function search(query, limit = 8) {
  const words = fold(query).split(/\s+/).filter(Boolean);
  const scored = reg.components.map((c) => {
    const name = fold(c.name);
    const text = fold(`${c.description} ${c.summary ?? ""} ${c.group ?? ""}`);
    const props = fold(c.props.map((p) => p.name).join(" "));
    let score = 0;
    for (const w of words) {
      if (name === w) score += 10;
      else if (name.includes(w)) score += 5;
      if (text.includes(w)) score += 2;
      if (props.includes(w)) score += 1;
    }
    return { c, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.c);
}

/** Confere um trecho TSX: nomes importados existem, props obrigatórias presentes, props desconhecidas. */
function validate(code) {
  const issues = [];
  const imported = [...code.matchAll(/import\s*\{([^}]*)\}\s*from\s*["']@juninmd\/sonido["']/g)].flatMap((m) =>
    m[1]
      .split(",")
      .map(
        (s) =>
          s
            .trim()
            .replace(/^type\s+/, "")
            .split(/\s+as\s+/)[0],
      )
      .filter(Boolean),
  );
  const known = new Set([...reg.components.map((c) => c.name), ...reg.utilities.map((u) => u.name)]);
  for (const n of imported) if (!known.has(n)) issues.push(`"${n}" não é exportado por @juninmd/sonido.`);
  if (imported.length && !/@juninmd\/sonido\/styles\.css/.test(code))
    issues.push('Falta importar "@juninmd/sonido/styles.css" (uma vez, na raiz do app).');
  for (const m of code.matchAll(/<([A-Z][A-Za-z0-9]*)\b((?:[^<>]|=>|\{[^{}]*\})*?)\/?>/g)) {
    const c = byName.get(m[1].toLowerCase());
    if (!c || c.name !== m[1]) continue;
    const attrs = m[2];
    if (/\{\s*\.\.\./.test(attrs)) continue;
    const given = new Set([...attrs.matchAll(/(?:^|\s)([a-zA-Z][\w-]*)(?==|\s|$)/g)].map((a) => a[1]));
    for (const p of c.props)
      if (p.required && p.name !== "children" && !given.has(p.name))
        issues.push(`<${c.name}> sem a prop obrigatória "${p.name}" (${p.type}).`);
    const names = new Set(c.props.map((p) => p.name));
    for (const g of given)
      if (
        !names.has(g) &&
        !/^(aria-|data-)/.test(g) &&
        ![
          "key",
          "ref",
          "id",
          "style",
          "className",
          "children",
          "onClick",
          "disabled",
          "type",
          "name",
          "title",
          "role",
          "tabIndex",
          "href",
          "target",
          "rel",
        ].includes(g)
      )
        issues.push(`<${c.name}> não declara a prop "${g}" (pode ser atributo HTML repassado; confira).`);
  }
  if (/style=\{\{[^}]*#[0-9a-fA-F]{3,8}/.test(code))
    issues.push("Cor crua em style: prefira tokens var(--sn-color-*).");
  return issues;
}

const TOOLS = [
  {
    name: "list_components",
    description: "Lista os componentes do Sonido por grupo, com uma linha de descrição cada.",
    inputSchema: {
      type: "object",
      properties: { group: { type: "string", description: "Filtra por grupo (ex.: Formulários)." } },
    },
    run: ({ group }) => {
      const list = reg.components.filter((c) => !group || fold(c.group) === fold(group));
      const groups = {};
      for (const c of list) {
        const g = c.group ?? "Outros";
        groups[g] = [...(groups[g] ?? []), `- ${c.name}: ${c.description.split("\n")[0]}`];
      }
      return `${reg.name}@${reg.version} — ${list.length} componentes\n\n${Object.entries(groups)
        .map(([g, l]) => `## ${g}\n${l.join("\n")}`)
        .join("\n\n")}`;
    },
  },
  {
    name: "get_component",
    description:
      "Props (tipo, obrigatória, descrição), import e um exemplo completo pronto para colar de um componente.",
    inputSchema: { type: "object", properties: { name: { type: "string" } }, required: ["name"] },
    run: ({ name }) => {
      const c = find(name);
      return [
        `# ${c.name} (${c.group ?? "—"})`,
        c.description,
        c.summary && c.summary !== c.description ? c.summary : "",
        `\n${c.import}`,
        `\n## Props\n${propsTable(c) || "(sem props próprias)"}`,
        c.example ? `\n## Exemplo\n\`\`\`tsx\n${c.example.trim()}\n\`\`\`` : "",
        c.docs ? `\nDocs: ${c.docs}` : "",
      ]
        .filter(Boolean)
        .join("\n");
    },
  },
  {
    name: "search_components",
    description:
      "Busca componentes por intenção em pt-BR ou inglês (ex.: 'data', 'upload', 'pix', 'gráfico de barras').",
    inputSchema: { type: "object", properties: { query: { type: "string" } }, required: ["query"] },
    run: ({ query }) => {
      const r = search(query);
      return r.length
        ? r.map((c) => `- ${c.name} (${c.group}): ${c.description.split("\n")[0]}`).join("\n")
        : "Nada encontrado.";
    },
  },
  {
    name: "get_tokens",
    description: "Tokens CSS --sn-* de um tema (cores, espaço, raio, sombra, movimento). Sem tema, lista os temas.",
    inputSchema: {
      type: "object",
      properties: {
        theme: { type: "string", enum: reg.themes },
        filter: { type: "string", description: "Prefixo, ex.: --sn-color" },
      },
    },
    run: ({ theme, filter }) => {
      if (!theme)
        return `Temas: ${reg.themes.join(", ")}. Aplique com <html data-theme="nome">. Tons da prop tone: ${reg.tones.join(", ")}.`;
      const base = reg.tokens.dark;
      const vars = theme === "dark" ? base : { ...base, ...reg.tokens[theme] };
      return Object.entries(vars)
        .filter(([k]) => !filter || k.startsWith(filter))
        .map(([k, v]) => `${k}: ${v};`)
        .join("\n");
    },
  },
  {
    name: "list_blocks",
    description:
      "Telas prontas (painel, login, checkout com Pix, configurações) feitas só com componentes do Sonido. Prefira partir de um bloco a montar a tela do zero.",
    inputSchema: { type: "object", properties: {} },
    run: () =>
      `${blocks.blocks.map((b) => `- ${b.name}: ${b.title}. ${b.description}`).join("\n")}\n\nCopie para o projeto com: npx @juninmd/sonido add <nome> (ou leia o código com get_block).`,
  },
  {
    name: "get_block",
    description: "Código-fonte completo de um bloco, pronto para colar no projeto, com os arquivos compartilhados.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", enum: blocks.blocks.map((b) => b.name) },
        withShared: { type: "boolean", description: "Inclui icons.tsx e blocks.css. Padrão: true." },
      },
      required: ["name"],
    },
    run: ({ name, withShared = true }) => {
      const b = blocks.blocks.find((x) => x.name === name);
      if (!b) throw new Error(`Bloco "${name}" não existe. Blocos: ${blocks.blocks.map((x) => x.name).join(", ")}.`);
      const files = [b.file, ...(withShared ? blocks.shared : [])];
      const lang = (f) => (f.endsWith(".css") ? "css" : "tsx");
      return `# ${b.title}\n\n${b.description}\n\nAtalho: npx @juninmd/sonido add ${b.name}\n\n${files
        .map((f) => `## ${f}\n\n\`\`\`${lang(f)}\n${readFileSync(join(BLOCKS, f), "utf8")}\`\`\``)
        .join("\n\n")}`;
    },
  },
  {
    name: "create_theme",
    description:
      "Gera um tema do Sonido a partir de uma cor de marca, com contraste WCAG AA garantido. Devolve CSS pronto.",
    inputSchema: {
      type: "object",
      properties: {
        accent: { type: "string", description: "Cor hex, ex.: #0ea5e9" },
        mode: { type: "string", enum: ["dark", "light"] },
        name: { type: "string", description: "Nome do tema (data-theme)." },
      },
      required: ["accent"],
    },
    run: async ({ accent, mode = "dark", name = "minha-marca" }) => {
      const { createTheme, themeToCss, contrastRatio } = await import(themeLib);
      const v = createTheme({ accent, mode });
      const r = (a, b) => contrastRatio(v[a], v[b]).toFixed(1);
      return `${themeToCss(v, `:root[data-theme="${name}"]`)}\n\n/* contraste: texto ${r("--sn-color-text", "--sn-color-surface")}:1, sobre ação ${r("--sn-color-on-accent", "--sn-color-accent")}:1, ação ${r("--sn-color-accent", "--sn-color-surface")}:1 */`;
    },
  },
  {
    name: "validate_usage",
    description:
      "Confere um trecho TSX que usa o Sonido: imports inexistentes, props obrigatórias faltando, props desconhecidas e cores cruas.",
    inputSchema: { type: "object", properties: { code: { type: "string" } }, required: ["code"] },
    run: ({ code }) => {
      const issues = validate(code);
      return issues.length
        ? `${issues.length} problema(s):\n${issues.map((i) => `- ${i}`).join("\n")}`
        : "Nenhum problema encontrado.";
    },
  },
];

const RULES = readFileSync(join(here, "../cli/ui-rules.md"), "utf8");

TOOLS.push(
  {
    name: "get_guidelines",
    description:
      "Regras de UI do Sonido: layout com Stack/Grid/Container/Section, escala de espaço e tipografia, estados obrigatórios, acessibilidade, movimento e o que evitar. Leia antes de montar uma tela.",
    inputSchema: { type: "object", properties: {} },
    run: () => RULES,
  },
  {
    name: "review_ui",
    description:
      "Revisa um trecho TSX ou CSS contra as regras de UI (espaço fora da escala, texto < 13px, transition: all, botão sem type, div clicável, Card dentro de Card, larguras que vazam no celular, sobrelinhas) e também confere o uso dos componentes. Rode antes de entregar.",
    inputSchema: {
      type: "object",
      properties: {
        code: { type: "string" },
        filename: { type: "string", description: "Nome do arquivo; .css ativa as regras de CSS. Padrão: tela.tsx." },
      },
      required: ["code"],
    },
    run: ({ code, filename = "tela.tsx" }) => {
      const ui = formatFindings(lintSource(code, filename));
      const usage = /\.css$/.test(filename) ? [] : validate(code);
      return usage.length ? `${ui}\n\nUso dos componentes:\n${usage.map((i) => `- ${i}`).join("\n")}` : ui;
    },
  },
);

const RESOURCES = [
  { uri: "sonido://guidelines", name: "Regras de UI", mimeType: "text/markdown" },
  { uri: "sonido://llms-full", name: "Catálogo completo", mimeType: "text/markdown" },
  ...reg.components.map((c) => ({ uri: `sonido://component/${c.name}`, name: c.name, mimeType: "text/markdown" })),
  ...blocks.blocks.map((b) => ({
    uri: `sonido://block/${b.name}`,
    name: `Bloco: ${b.title}`,
    mimeType: "text/markdown",
  })),
];

async function handle(msg) {
  const { id, method, params = {} } = msg;
  switch (method) {
    case "initialize":
      return {
        protocolVersion: params.protocolVersion ?? "2025-06-18",
        capabilities: { tools: {}, resources: {} },
        serverInfo: { name: "sonido", version: reg.version },
        instructions:
          "Use o Sonido (@juninmd/sonido) para UI React. Fluxo: 1) get_guidelines (regras de layout, espaço, tipografia e estados); 2) para uma tela, comece por list_blocks/get_block e adapte; 3) search_components ou get_component para as props reais; 4) monte o layout com Container, Section, Stack e Grid (nunca div com gap em px) e envolva dados com DataState; 5) rode review_ui no código gerado e corrija tudo antes de entregar.",
      };
    case "ping":
      return {};
    case "tools/list":
      return { tools: TOOLS.map(({ run, ...t }) => t) };
    case "tools/call": {
      const tool = TOOLS.find((t) => t.name === params.name);
      if (!tool) throw Object.assign(new Error(`Ferramenta desconhecida: ${params.name}`), { code: -32602 });
      try {
        return { content: [{ type: "text", text: await tool.run(params.arguments ?? {}) }] };
      } catch (e) {
        return { content: [{ type: "text", text: e.message }], isError: true };
      }
    }
    case "resources/list":
      return { resources: RESOURCES };
    case "resources/read": {
      const uri = params.uri;
      const tool = (n) => TOOLS.find((t) => t.name === n);
      const last = uri.split("/").pop();
      const text =
        uri === "sonido://guidelines"
          ? RULES
          : uri === "sonido://llms-full"
            ? tool("list_components").run({})
            : uri.startsWith("sonido://block/")
              ? tool("get_block").run({ name: last })
              : tool("get_component").run({ name: last });
      return { contents: [{ uri, mimeType: "text/markdown", text }] };
    }
    default:
      if (id === undefined) return undefined;
      throw Object.assign(new Error(`Método não suportado: ${method}`), { code: -32601 });
  }
}

const send = (o) => process.stdout.write(`${JSON.stringify(o)}\n`);
const rl = createInterface({ input: process.stdin });
rl.on("line", async (line) => {
  if (!line.trim()) return;
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    return send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "JSON inválido" } });
  }
  try {
    const result = await handle(msg);
    if (msg.id !== undefined && result !== undefined) send({ jsonrpc: "2.0", id: msg.id, result });
  } catch (e) {
    if (msg.id !== undefined)
      send({ jsonrpc: "2.0", id: msg.id, error: { code: e.code ?? -32603, message: e.message } });
  }
});
