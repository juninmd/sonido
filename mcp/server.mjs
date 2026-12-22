#!/usr/bin/env node
// Servidor MCP do Sonido (stdio, JSON-RPC 2.0, sem dependências).
// Dá a agentes (Claude, Cursor, Copilot...) o catálogo real do pacote: componentes, props,
// exemplos, tokens, temas e uma checagem de uso. Rode: npx -y -p @juninmd/sonido sonido-mcp
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath, pathToFileURL } from "node:url";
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
const TAILWIND_FILE = join(here, "../dist/tailwind.css");
const TOKENS_SRC_FILE = join(here, "../src/tokens/tokens.css");
const BUILD_TOKENS_SCRIPT = join(here, "../scripts/build-tokens.mjs");
const LLMS_FULL_FILE = join(here, "../public/llms-full.txt");
const BLOCKS = join(here, "../blocks");
const blocks = existsSync(join(BLOCKS, "blocks.json"))
  ? JSON.parse(readFileSync(join(BLOCKS, "blocks.json"), "utf8"))
  : { blocks: [], shared: [] };

const fold = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

// O name do create_theme vira seletor CSS (:root[data-theme="..."]): só slug seguro, sem aspas/espaço.
const THEME_SLUG = /^[a-z][a-z0-9-]*$/;

function find(name) {
  if (!name) throw new Error("Informe o nome do componente (veja list_components).");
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

const SYNONYMS = {
  modal: ["dialog", "alertdialog", "sheet"],
  popup: ["dialog", "popover", "tooltip", "hovercard"],
  dropdown: ["dropdownmenu", "select", "menu"],
  menu: ["dropdownmenu", "contextmenu", "menubar", "menu"],
  select: ["select", "combobox", "radiogroup"],
  combobox: ["combobox", "omnisearch"],
  otp: ["inputotp"],
  "2fa": ["inputotp"],
  codigo: ["inputotp", "copyfield"],
  code: ["inputotp", "copyfield", "kbd"],
  pin: ["inputotp"],
  toast: ["toast", "alert", "statusbanner"],
  snackbar: ["toast", "alert"],
  notification: ["toast", "alert", "statusbanner", "livebadge"],
  notificacao: ["toast", "alert", "statusbanner", "livebadge"],
  spinner: ["spinner", "skeleton", "datastate", "scanprogress"],
  loader: ["spinner", "skeleton", "datastate", "progressbar"],
  loading: ["spinner", "skeleton", "datastate"],
  carregando: ["spinner", "skeleton", "datastate"],
  wizard: ["stepper"],
  steps: ["stepper"],
  etapas: ["stepper"],
  sidebar: ["sidebar", "navrail", "navigationmenu", "appheader"],
  nav: ["sidebar", "navrail", "navigationmenu", "appheader", "breadcrumb", "tabs"],
  navbar: ["appheader", "floatingheader", "navigationmenu"],
  drawer: ["drawer", "sheet"],
  sheet: ["sheet", "drawer"],
  gaveta: ["drawer", "sheet"],
  clipboard: ["copyfield"],
  copy: ["copyfield"],
  copiar: ["copyfield"],
  datepicker: ["datepicker", "calendar"],
  calendar: ["calendar", "datepicker", "activitycalendar"],
  calendario: ["calendar", "datepicker", "activitycalendar"],
  data: ["datepicker", "calendar", "datastate", "datatable"],
  upload: ["fileupload", "dropoverlay"],
  dropzone: ["dropoverlay", "fileupload"],
  arquivo: ["fileupload", "dropoverlay"],
  table: ["datatable", "table"],
  tabela: ["datatable", "table"],
  datagrid: ["datatable", "virtuallist"],
  chart: [
    "areachart",
    "barchart",
    "donutchart",
    "groupedbarchart",
    "sparkline",
    "stackedcolumns",
    "sunburst",
    "treemap",
    "forcegraph",
    "heatmap",
  ],
  graph: ["areachart", "barchart", "donutchart", "forcegraph", "sunburst", "treemap"],
  grafico: [
    "areachart",
    "barchart",
    "donutchart",
    "groupedbarchart",
    "sparkline",
    "stackedcolumns",
    "sunburst",
    "treemap",
  ],
  pix: ["pixcard"],
  cpf: ["maskedfield"],
  cnpj: ["maskedfield"],
  telefone: ["maskedfield"],
  cep: ["maskedfield"],
  badge: ["badge", "livebadge", "filterchips"],
  tag: ["badge", "filterchips"],
  chip: ["filterchips", "badge"],
  switch: ["switch", "toggle", "togglecard"],
  toggle: ["toggle", "togglegroup", "switch", "togglecard"],
  tabs: ["tabs", "subtabs"],
  abas: ["tabs", "subtabs"],
  accordion: ["accordion", "collapsible"],
  slider: ["slider"],
  range: ["slider"],
  rating: ["rating"],
  estrelas: ["rating"],
  timeline: ["timeline"],
  historico: ["timeline"],
  tree: ["treeview"],
  arvore: ["treeview"],
  command: ["commandpalette", "omnisearch"],
  palette: ["commandpalette", "omnisearch"],
  busca: ["searchfield", "omnisearch", "commandpalette"],
  search: ["searchfield", "omnisearch", "commandpalette"],
  confirm: ["alertdialog", "confirmbutton"],
  delete: ["alertdialog", "confirmbutton"],
  excluir: ["alertdialog", "confirmbutton"],
  confirmar: ["alertdialog", "confirmbutton"],
  empty: ["emptystate", "datastate"],
  vazio: ["emptystate", "datastate"],
  error: ["errorboundary", "datastate", "alert"],
  erro: ["errorboundary", "datastate", "alert"],
  density: ["sonidoprovider", "table", "datatable"],
  densidade: ["sonidoprovider", "table", "datatable"],
  theme: ["themeswitcher", "themeeditor", "themegenerator", "sonidoprovider"],
  tema: ["themeswitcher", "themeeditor", "themegenerator", "sonidoprovider"],
  tailwind: ["sonidoprovider"],
};

function search(query, limit = 8) {
  const words = fold(query).split(/\s+/).filter(Boolean);
  const synTargets = new Set(words.flatMap((w) => SYNONYMS[w] ?? []));
  const scored = reg.components.map((c) => {
    const name = fold(c.name);
    const text = fold(`${c.description} ${c.summary ?? ""} ${c.group ?? ""}`);
    const props = fold(c.props.map((p) => p.name).join(" "));
    let score = 0;
    if (synTargets.has(name)) score += 9;
    for (const st of synTargets) {
      if (name !== st && name.startsWith(st)) score += 4;
    }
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
    .sort((a, b) => b.score - a.score || a.c.name.length - b.c.name.length)
    .slice(0, limit)
    .map((s) => s.c);
}

/** Confere um trecho TSX: nomes importados existem, props obrigatórias presentes, props desconhecidas e regras de token/densidade. */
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
  if (imported.length && !/@juninmd\/sonido\/(?:styles\.css|css\/base\.css|tailwind\.css)/.test(code))
    issues.push('Falta importar "@juninmd/sonido/styles.css" ou "@juninmd/sonido/css/base.css".');
  for (const dm of code.matchAll(/\bdata-density\s*=\s*["']([^"']+)["']/g)) {
    if (!(reg.density ?? ["compact", "comfortable", "spacious"]).includes(dm[1])) {
      issues.push(`data-density="${dm[1]}" inválido. Valores aceitos: compact, comfortable, spacious.`);
    }
  }
  if (/\b(?:bg|text|border|ring|fill|stroke)-\[#[0-9a-fA-F]{3,8}\]/.test(code)) {
    issues.push("Cor hex arbitrária no Tailwind: use classes do @theme inline (bg-sn-*, text-sn-*, border-sn-*).");
  }
  for (const m of code.matchAll(/<([A-Z][A-Za-z0-9]*)\b((?:[^<>]|=>|\{[^{}]*\})*?)\/?>/g)) {
    const c = byName.get(m[1].toLowerCase());
    if (!c || c.name !== m[1]) continue;
    const attrs = m[2];
    if (/\{\s*\.\.\./.test(attrs)) continue;
    // Texto dentro de aspas e expressões {…} não são nomes de prop: remova antes de extrair os atributos.
    let clean = attrs.replace(/"[^"]*"|'[^']*'/g, '""');
    while (/\{[^{}]*\}/.test(clean)) clean = clean.replace(/\{[^{}]*\}/g, "{}");
    const given = new Set([...clean.matchAll(/(?:^|\s)([a-zA-Z][\w-]*)(?==|\s|$)/g)].map((a) => a[1]));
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
        c.cssImport ? `CSS por componente: \`${c.cssImport}\` (com \`@juninmd/sonido/css/base.css\`)` : "",
        c.parent ? `Componente pai: ${c.parent}` : "",
        c.subcomponents?.length ? `Subcomponentes: ${c.subcomponents.join(", ")}` : "",
        c.slots?.length ? `Slots (data-slot): ${c.slots.join(", ")}` : "",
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
      if (theme !== "dark" && !Object.hasOwn(reg.tokens, theme))
        throw new Error(`Tema "${theme}" não existe. Temas: ${reg.themes.join(", ")}.`);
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
        name: {
          type: "string",
          pattern: "^[a-z][a-z0-9-]*$",
          description: "Nome do tema (data-theme) em slug, ex.: minha-marca.",
        },
      },
      required: ["accent"],
    },
    run: async ({ accent, mode = "dark", name = "minha-marca" }) => {
      if (!/^#?(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(accent)))
        throw new Error(`accent deve ser cor hex de 3 ou 6 dígitos, ex.: #0ea5e9. Recebido: "${accent}".`);
      if (typeof name !== "string" || !THEME_SLUG.test(name))
        throw new Error(`name deve ser um slug válido (/^[a-z][a-z0-9-]*$/), ex.: "minha-marca". Recebido: "${name}".`);
      if (mode !== "dark" && mode !== "light") throw new Error(`mode deve ser "dark" ou "light". Recebido: "${mode}".`);
      const { createTheme, themeToCss, contrastRatio } = await import(pathToFileURL(themeLib).href);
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
  {
    name: "get_tailwind_setup",
    description:
      "Mostra a configuração completa de Tailwind CSS v4 do Sonido: ordem de @layer, tokens @theme inline, @custom-variant e @utility.",
    inputSchema: {
      type: "object",
      properties: {
        filter: {
          type: "string",
          description: "Filtra tokens, variantes ou utilitários por substring (ex.: btn, sn-compact, blur).",
        },
      },
    },
    run: async ({ filter } = {}) => {
      let raw = existsSync(TAILWIND_FILE) ? readFileSync(TAILWIND_FILE, "utf8") : "";
      if (!raw && existsSync(BUILD_TOKENS_SCRIPT) && existsSync(TOKENS_SRC_FILE)) {
        const { buildTailwind, parseThemes } = await import(pathToFileURL(BUILD_TOKENS_SCRIPT).href);
        const themes = parseThemes(readFileSync(TOKENS_SRC_FILE, "utf8"));
        raw = buildTailwind(Object.assign({}, ...Object.values(themes)));
      }
      if (!raw)
        return 'Importe "@import \\"@juninmd/sonido/tailwind.css\\";" após Tailwind e styles.css (rode npm run build antes).';
      if (!filter) return raw;
      const f = filter.toLowerCase();
      const matched = raw
        .split("\n")
        .filter((l) => l.toLowerCase().includes(f))
        .join("\n");
      return matched || `Nenhuma entrada encontrada para "${filter}".`;
    },
  },
);

const TOOL_ANNOTATIONS = { readOnlyHint: true, idempotentHint: true, openWorldHint: false };

const PROMPTS = [
  {
    name: "build-screen",
    description:
      "Guia o agente para construir uma tela React completa e responsiva usando blocos e componentes reais do Sonido.",
    arguments: [
      { name: "description", description: "O que a tela faz (ex.: lista de clientes, checkout Pix).", required: false },
      { name: "theme", description: "Tema inicial (dark, light, aurora, glass, canto...).", required: false },
    ],
    render: ({ description = "nova tela", theme = "dark" } = {}) =>
      `Construa "${description}" com @juninmd/sonido (tema "${theme}"):\n` +
      "1) Chame `get_guidelines` para seguir layout, escala, tipografia e estados.\n" +
      "2) Consulte `list_blocks` / `get_block` e reaproveite o bloco mais próximo antes de criar do zero.\n" +
      "3) Use `search_components` e `get_component` para confirmar props reais, subcomponentes, `slots` e `cssImport`.\n" +
      "4) Monte com `Container`, `Section`, `Stack`, `Grid` e trate carregando/erro/vazio via `DataState`.\n" +
      "5) Antes de entregar, valide o código com `review_ui` e `validate_usage` (0 erros e 0 hex hardcoded).",
  },
  {
    name: "setup-tailwind-v4",
    description:
      "Configura o Sonido com Tailwind CSS v4 preservando cascade @layer, tokens @theme inline e variantes de densidade/tema.",
    arguments: [
      { name: "theme", description: "Tema desejado.", required: false },
      { name: "density", description: "compact | comfortable | spacious.", required: false },
    ],
    render: ({ theme = "aurora", density = "comfortable" } = {}) =>
      `Configure Tailwind CSS v4 com Sonido (tema "${theme}", densidade "${density}"):\n` +
      '1) No CSS global, respeite a ordem: `@import "tailwindcss"; @import "@juninmd/sonido/styles.css"; @import "@juninmd/sonido/tailwind.css";`.\n' +
      "2) Chame `get_tailwind_setup` e `get_tokens` para obter as classes `bg-sn-*`, `p-sn-*`, `@custom-variant` (`dark:`, `sn-compact:`, `sn-theme-*`) e `@utility` (`sn-focus-ring`, `sn-glass-surface`).\n" +
      `3) Aplique \`data-theme="${theme}"\` e \`data-density="${density}"\` no \`<html>\` ou em \`<SonidoProvider>\`, sem usar \`bg-[#...]\` nem cores cruas.`,
  },
  {
    name: "audit-accessibility",
    description: "Revisa código React/CSS gerado com foco em WCAG 2.2 AA, RTL lógico, alto contraste e alvos táteis.",
    arguments: [],
    render: () =>
      "Audite a acessibilidade WCAG 2.2 AA de código com Sonido:\n" +
      "1) Rode `review_ui` no TSX e CSS.\n" +
      "2) Verifique alvos mínimos (`--sn-control-h` / `--sn-hit`), foco visível com `box-shadow: var(--sn-ring)` ou `outline-offset: -2px` em painéis `overflow: hidden`, e suporte a `@media (forced-colors: active)`.\n" +
      "3) Prefira propriedades CSS lógicas (`inset-inline-*`, `margin-inline-*`) para compatibilidade RTL e `tabular-nums` em números dinâmicos.",
  },
];

const RESOURCES = [
  { uri: "sonido://guidelines", name: "Regras de UI", mimeType: "text/markdown" },
  { uri: "sonido://llms-full", name: "Catálogo completo", mimeType: "text/markdown" },
  { uri: "sonido://tailwind", name: "Bridge Tailwind v4", mimeType: "text/css" },
  { uri: "sonido://tokens", name: "Resumo de tokens e temas", mimeType: "text/css" },
  ...reg.components.map((c) => ({ uri: `sonido://component/${c.name}`, name: c.name, mimeType: "text/markdown" })),
  ...blocks.blocks.map((b) => ({
    uri: `sonido://block/${b.name}`,
    name: `Bloco: ${b.title}`,
    mimeType: "text/markdown",
  })),
];

async function handle(msg) {
  const { id, method } = msg;
  const params = msg.params ?? {};
  switch (method) {
    case "initialize":
      return {
        protocolVersion: params.protocolVersion ?? "2025-06-18",
        capabilities: { tools: {}, resources: {}, prompts: {} },
        serverInfo: { name: "sonido", version: reg.version },
        instructions:
          "Use o Sonido (@juninmd/sonido) para UI React. Fluxo: 1) get_guidelines (regras de layout, espaço, tipografia e estados); 2) para uma tela, comece por list_blocks/get_block e adapte; 3) search_components ou get_component para props reais, subcomponentes, cssImport e slots; 4) se usar Tailwind v4, chame get_tailwind_setup; 5) monte o layout com Container, Section, Stack e Grid e envolva dados com DataState; 6) rode review_ui antes de entregar.",
      };
    case "ping":
      return {};
    case "tools/list":
      return { tools: TOOLS.map(({ run, ...t }) => ({ ...t, annotations: TOOL_ANNOTATIONS })) };
    case "tools/call": {
      const tool = TOOLS.find((t) => t.name === params.name);
      if (!tool) throw Object.assign(new Error(`Ferramenta desconhecida: ${params.name}`), { code: -32602 });
      try {
        return { content: [{ type: "text", text: await tool.run(params.arguments ?? {}) }] };
      } catch (e) {
        return { content: [{ type: "text", text: e.message }], isError: true };
      }
    }
    case "prompts/list":
      return { prompts: PROMPTS.map(({ render, ...p }) => p) };
    case "prompts/get": {
      const pr = PROMPTS.find((p) => p.name === params.name);
      if (!pr) throw Object.assign(new Error(`Prompt desconhecido: ${params.name}`), { code: -32602 });
      return {
        description: pr.description,
        messages: [{ role: "user", content: { type: "text", text: pr.render(params.arguments ?? {}) } }],
      };
    }
    case "resources/list":
      return { resources: RESOURCES };
    case "resources/read": {
      const uri = params.uri;
      if (typeof uri !== "string") throw Object.assign(new Error("Informe a uri do recurso."), { code: -32602 });
      const tool = (n) => TOOLS.find((t) => t.name === n);
      const last = uri.split("/").pop();
      const mimeType = uri === "sonido://tailwind" || uri === "sonido://tokens" ? "text/css" : "text/markdown";
      const text =
        uri === "sonido://guidelines"
          ? RULES
          : uri === "sonido://llms-full"
            ? existsSync(LLMS_FULL_FILE)
              ? readFileSync(LLMS_FULL_FILE, "utf8")
              : tool("list_components").run({})
            : uri === "sonido://tailwind"
              ? await tool("get_tailwind_setup").run({})
              : uri === "sonido://tokens"
                ? `${tool("get_tokens").run({ theme: "dark" })}\n/* ${tool("get_tokens").run({})} */`
                : uri.startsWith("sonido://block/")
                  ? tool("get_block").run({ name: last })
                  : tool("get_component").run({ name: last });
      return { contents: [{ uri, mimeType, text }] };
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
  // `null`, número ou lote (removido do MCP em 2025-06): responde o erro em vez de derrubar o servidor.
  if (msg === null || typeof msg !== "object" || Array.isArray(msg))
    return send({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Requisição inválida" } });
  try {
    const result = await handle(msg);
    if (msg.id !== undefined && result !== undefined) send({ jsonrpc: "2.0", id: msg.id, result });
  } catch (e) {
    if (msg.id !== undefined)
      send({ jsonrpc: "2.0", id: msg.id, error: { code: e.code ?? -32603, message: e.message } });
  }
});
