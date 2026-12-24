#!/usr/bin/env node
// Gera o catálogo legível por máquina do Sonido a partir do código-fonte:
//   dist/registry.json   → usado pelo servidor MCP (npx sonido-mcp)
//   public/llms.txt      → índice para LLMs (padrão llmstxt.org)
//   public/llms-full.txt → tudo: props e exemplos de cada componente
//   public/r/*.json      → registry compatível com `npx shadcn add`
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SRC = join(ROOT, "src");
// O TypeScript devolve caminhos com "/" mesmo no Windows; compare sempre normalizado.
const norm = (p) => p.replaceAll("\\", "/");
const SRC_PREFIX = `${norm(SRC)}/`;
const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
const HOME = pkg.homepage.replace(/\/$/, "");
// Endereço da página do componente no site (site/src/lib/registry.ts usa a mesma regra): DataTable → data-table.
const pageSlug = (s) =>
  s
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
const RULES_MD = readFileSync(join(ROOT, "cli/ui-rules.md"), "utf8");

const program = ts.createProgram([join(SRC, "index.ts")], {
  jsx: ts.JsxEmit.ReactJSX,
  module: ts.ModuleKind.ESNext,
  target: ts.ScriptTarget.ES2022,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true,
  skipLibCheck: true,
});
const checker = program.getTypeChecker();
const indexFile = program.getSourceFile(join(SRC, "index.ts"));
const moduleSym = checker.getSymbolAtLocation(indexFile);
const exportsList = checker.getExportsOfModule(moduleSym);

const doc = (sym) => ts.displayPartsToString(sym.getDocumentationComment(checker)).trim();
const inSrc = (decl) => norm(decl.getSourceFile().fileName).startsWith(SRC_PREFIX);

// ---- Histórias: grupo, descrição e exemplo ao vivo -------------------------------------------
const stories = {};
for (const f of readdirSync(join(SRC, "stories")).filter((n) => n.endsWith(".stories.tsx"))) {
  const text = readFileSync(join(SRC, "stories", f), "utf8");
  const sf = ts.createSourceFile(f, text, ts.ScriptTarget.ES2022, true, ts.ScriptKind.TSX);
  let code = null;
  let title = null;
  let description = null;
  const visit = (n) => {
    if (ts.isVariableDeclaration(n) && n.name.getText() === "code" && n.initializer) {
      if (ts.isNoSubstitutionTemplateLiteral(n.initializer)) code = n.initializer.text;
    }
    if (ts.isPropertyAssignment(n)) {
      const k = n.name.getText();
      const v = n.initializer;
      const str = ts.isStringLiteral(v) || ts.isNoSubstitutionTemplateLiteral(v) ? v.text : null;
      if (k === "title" && str) title = str;
      if (k === "component" && str) description = str;
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  const imported = [...text.matchAll(/import \{([^}]*)\} from "\.\.\/index"/g)].flatMap((m) =>
    m[1].split(",").map((s) => s.trim()),
  );
  for (const name of imported) stories[name] ??= { file: f, code, title, description };
}

// ---- Componentes e utilitários ---------------------------------------------------------------
const names = new Set(exportsList.map((s) => s.name));
const HOOKS = ["useState", "useEffect", "useRef", "useMemo", "useCallback"];
const ICON =
  "// Ícone de exemplo: troque pelo seu set (lucide-react, phosphor...).\nconst Icon = ({ name }) => <span aria-hidden>★</span>;\n";

export function toCopy(source) {
  // `React.useState` funciona no editor ao vivo (React está no escopo), mas não colado num arquivo: vira import.
  const code = source.replace(/\bReact\.(use[A-Z]\w*)/g, "$1");
  const ids = new Set(code.match(/\b[A-Za-z_][A-Za-z0-9_]*\b/g) ?? []);
  const lib = [...names].filter((n) => ids.has(n)).sort();
  const hooks = HOOKS.filter((h) => ids.has(h));
  const body = code
    .replace(/\n*render\(<Demo \/>\);?\s*$/, "\n")
    .replace(/^function Demo\(/m, "export default function Demo(");
  const lines = [];
  if (hooks.length) lines.push(`import { ${hooks.join(", ")} } from "react";`);
  if (lib.length) lines.push(`import { ${lib.join(", ")} } from "@juninmd/sonido";`);
  if (/\bz\./.test(code)) lines.push('import { z } from "zod";');
  lines.push('import "@juninmd/sonido/styles.css";');
  return `${lines.join("\n")}\n\n${ids.has("Icon") ? `${ICON}\n` : ""}${body}`;
}

function propsOf(fnSym) {
  const decl = fnSym.valueDeclaration ?? fnSym.declarations?.[0];
  if (!decl) return [];
  const type = checker.getTypeOfSymbolAtLocation(fnSym, decl);
  const sig = type.getCallSignatures()[0];
  const param = sig?.getParameters()[0];
  if (!param) return [];
  const pType = checker.getTypeOfSymbolAtLocation(param, decl);
  // Props vindas de Omit/Pick são sintéticas: a declaração fica em links.syntheticOrigin.
  const declsOf = (p) => p.declarations ?? p.links?.syntheticOrigin?.declarations ?? [];
  return pType
    .getApparentProperties()
    .filter((p) => declsOf(p).some(inSrc))
    .map((p) => {
      const d = declsOf(p).find(inSrc);
      const optional = (p.flags & ts.SymbolFlags.Optional) !== 0;
      let t = checker.typeToString(checker.getTypeOfSymbolAtLocation(p, d), undefined, ts.TypeFormatFlags.NoTruncation);
      if (optional) t = t.replace(/ \| undefined$/, "");
      return { name: p.name, type: t, required: !optional, description: doc(p) || doc(p.links?.syntheticOrigin ?? p) };
    });
}

const folderMetaCache = new Map();
function folderMeta(folder) {
  if (!folder) return { cssImport: null, slots: [] };
  if (folderMetaCache.has(folder)) return folderMetaCache.get(folder);
  const dir = join(SRC, "components", folder);
  let cssImport = existsSync(join(dir, `${folder}.css`)) ? `import "@juninmd/sonido/css/${folder}.css";` : null;
  // Sheet reexporta Dialog, cujo CSS fica em dist/css/Dialog.css.
  if (!cssImport && folder === "Sheet" && existsSync(join(SRC, "components/Dialog/Dialog.css"))) {
    cssImport = 'import "@juninmd/sonido/css/Sheet.css";';
  }
  const slotSet = new Set();
  if (existsSync(dir)) {
    for (const f of readdirSync(dir)) {
      if (!f.endsWith(".tsx") || /\.(test|stories)\.tsx$/.test(f)) continue;
      const srcText = readFileSync(join(dir, f), "utf8");
      for (const m of srcText.matchAll(/data-slot="([\w-]+)"/g)) slotSet.add(m[1]);
    }
  }
  const meta = { cssImport, slots: [...slotSet].sort() };
  folderMetaCache.set(folder, meta);
  return meta;
}

const components = [];
const utilities = [];
for (const sym of exportsList) {
  const target = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
  const decl = target.valueDeclaration ?? target.declarations?.[0];
  if (!decl || !(target.flags & (ts.SymbolFlags.Function | ts.SymbolFlags.Variable))) continue;
  const file = relative(ROOT, decl.getSourceFile().fileName).replaceAll("\\", "/");
  const isComponent = /^[A-Z]/.test(sym.name) && file.startsWith("src/components/") && !/^[A-Z0-9_]+$/.test(sym.name);
  const story = stories[sym.name];
  if (isComponent) {
    const group = story?.title?.split("/")[0] ?? null;
    const folder = file.split("/")[2];
    const meta = folderMeta(folder);
    components.push({
      name: sym.name,
      group,
      description: doc(sym) || doc(target),
      summary: story?.description ?? null,
      import: `import { ${sym.name} } from "@juninmd/sonido";`,
      cssImport: meta.cssImport,
      slots: meta.slots,
      props: propsOf(target),
      example: story?.code ? toCopy(story.code) : null,
      // Página do componente no site (exemplo, editor ao vivo e props); o Storybook fica em /storybook/.
      docs: story?.code ? `${HOME}/componentes/${pageSlug(sym.name)}/` : null,
      story: story?.title
        ? `${HOME}/storybook/?path=/docs/${encodeURIComponent(story.title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-"))}--docs`
        : null,
      source: file,
    });
  } else {
    utilities.push({ name: sym.name, description: doc(sym) || doc(target), source: file });
  }
}

// ---- Tokens e temas --------------------------------------------------------------------------
const css = readFileSync(join(SRC, "tokens/tokens.css"), "utf8");
const themes = { dark: {} };
for (const block of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const sel = block[1].trim();
  const vars = Object.fromEntries([...block[2].matchAll(/(--sn-[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
  const theme =
    sel.match(/data-theme="([\w-]+)"/)?.[1] ??
    (sel.endsWith(":root") || sel.endsWith(".sn-theme-dark") ? "dark" : null);
  // "auto" é só o tema claro dentro de prefers-color-scheme; não é um tema à parte.
  if (theme && theme !== "auto") themes[theme] = { ...(themes[theme] ?? {}), ...vars };
}

// Subcomponentes (CardTitle, AvatarGroup...) herdam grupo/docs e ganham vínculo parent/subcomponents.
const folderOf = (c) => c.source.split("/")[2];
const byFolderAll = {};
for (const c of components) {
  const f = folderOf(c);
  byFolderAll[f] = [...(byFolderAll[f] ?? []), c];
}
const mainByFolder = {};
for (const [f, list] of Object.entries(byFolderAll)) {
  mainByFolder[f] = list.find((c) => c.name === f) ?? list.find((c) => c.group) ?? list[0];
}
for (const c of components) {
  const f = folderOf(c);
  const main = mainByFolder[f];
  const siblings = (byFolderAll[f] ?? [])
    .filter((x) => x.name !== c.name)
    .map((x) => x.name)
    .sort();
  if (!c.group && main) Object.assign(c, { group: main.group, docs: main.docs, story: main.story });
  if (!c.docs && main) c.docs = main.docs;
  if (main && main.name !== c.name) c.parent = main.name;
  else if (siblings.length > 0) c.subcomponents = siblings;
}

const registryNames = new Set(components.map((c) => c.name));
// ---- Blocos: telas prontas copiáveis --------------------------------------------------------
const BLK = join(ROOT, "blocks");
const blockManifest = JSON.parse(readFileSync(join(BLK, "blocks.json"), "utf8"));
const blocks = blockManifest.blocks.map((b) => {
  const source = readFileSync(join(BLK, b.file), "utf8");
  const uses = [
    ...new Set(
      [...source.matchAll(/import \{([^}]*)\} from "@juninmd\/sonido"/g)].flatMap((m) =>
        m[1]
          .split(",")
          .map((x) => x.trim().replace(/^type\s+/, ""))
          .filter((x) => /^[A-Z]/.test(x) && registryNames.has(x)),
      ),
    ),
  ];
  return { ...b, add: `npx @juninmd/sonido add ${b.name}`, uses, source };
});

const registry = {
  name: pkg.name,
  version: pkg.version,
  homepage: HOME,
  install: `npm install ${pkg.name}`,
  setup: [
    'import "@juninmd/sonido/styles.css";',
    'Coloque class="sn-body" no <body>. Tema: <html data-theme="light">.',
  ],
  themes: Object.keys(themes),
  density: ["compact", "comfortable", "spacious"],
  tailwind: '@import "@juninmd/sonido/tailwind.css";',
  tones: ["accent", "violet", "aqua", "gold", "success", "warning", "danger", "info", "neutral"],
  components: components.sort((a, b) => a.name.localeCompare(b.name)),
  utilities: utilities.sort((a, b) => a.name.localeCompare(b.name)),
  blocks: blocks.map(({ source, ...b }) => b),
  tokens: themes,
};

mkdirSync(join(ROOT, "dist"), { recursive: true });
writeFileSync(join(ROOT, "dist/registry.json"), JSON.stringify(registry, null, 2));

// ---- llms.txt --------------------------------------------------------------------------------
const byGroup = {};
for (const c of registry.components) {
  const g = c.group ?? "Outros";
  byGroup[g] = [...(byGroup[g] ?? []), c];
}
const short = [
  `# Sonido (${pkg.name})`,
  "",
  `> ${pkg.description} React 18+, ESM, CSS em um arquivo, sem dependências além do React.`,
  "",
  `Instale com \`${registry.install}\`, importe \`@juninmd/sonido/styles.css\` uma vez e use os componentes (ou por componente: \`@juninmd/sonido/css/base.css\` + \`./css/<Nome>.css\`).`,
  'Temas por atributo: `<html data-theme="light">`. Densidade: `data-density="compact|comfortable|spacious"`. Idioma/RTL: `<SonidoProvider locale="en-US" dir="rtl" density="comfortable">`.',
  "Servidor MCP para agentes: `npx -y -p @juninmd/sonido sonido-mcp` (tools + `get_tailwind_setup` + `prompts`). CLI: `npx @juninmd/sonido init | add <bloco> | theme <#hex> | tokens`.",
  'Tokens para Figma (W3C DTCG): `@juninmd/sonido/tokens.json`. Tailwind v4 (`@theme inline`, `@custom-variant`, `@utility`): `@import "@juninmd/sonido/tailwind.css"`.',
  "",
  "## Guia de escolha rápida (Quando usar / Evitar)",
  "",
  "| Necessidade / Intenção | Use | Evite |",
  "| --- | --- | --- |",
  "| Confirmação destrutiva / modal crítico | `AlertDialog` (ou `ConfirmButton` inline) | `window.confirm` ou `Dialog` genérico sem ação explícita |",
  "| Diálogo modal geral | `Dialog` | `<div>` com `position: fixed` manual |",
  "| Painel lateral / gaveta mobile | `Sheet` ou `Drawer` | `Dialog` manual em canto de tela |",
  "| Notificação temporária | `Toast` (`useToast`) | `Alert` flutuante com `position: fixed` |",
  "| Código 2FA / OTP | `InputOTP` | Vários `<input maxLength={1}>` soltos |",
  "| Região assíncrona (carregando/erro/vazio) | `DataState` (ou props `loading`/`error`/`onRetry` em tabelas/gráficos) | Ternário sem estado de erro ou recuperação |",
  '| Tabelas densas e controles compactos | `DataTable` / `Table` + `data-density="compact"` | CSS ad-hoc encolhendo `font-size < 13px` |',
  "| Escolha única de modo/opção | `SegmentedControl`, `Tabs`, `SubTabs` ou `RadioGroup` | Fileira de vários `<Button>` disputando destaque |",
  '| Estilização customizada com Tailwind v4 | `@import "@juninmd/sonido/tailwind.css"` (`bg-sn-surface`, `sn-compact:`, `sn-focus-ring`) | Cores hex cruas (`bg-[#...]`) que quebram os 10 temas |',
  "",
  "## Regras de UI (resumo)",
  "",
  '- Layout com `Container`, `Section`, `Stack` e `Grid`; espaço só da escala (`gap="sm|md|lg|xl"`), nunca `gap` em px.',
  "- Texto em 3 tamanhos com `Text` (13, 15 e 18px), nada abaixo de 13px, rótulos em frase normal.",
  "- Toda região de dados com carregando, erro e vazio (`DataState`, ou `loading`/`error`/`onRetry` em tabela, lista e gráficos).",
  "- Sem sobrelinha ou selo acima do título, sem Card dentro de Card, uma ação primária por seção.",
  "- Sem rolagem lateral em 390px. Alvos de toque de 24px ou mais. Movimento de 140 a 240ms, nunca `transition: all`.",
  "- Comece pelos blocos prontos e confira com `npx @juninmd/sonido lint src` (ou a ferramenta MCP `review_ui`).",
  `- [Regras completas](${HOME}/ui-rules.md)`,
  "",
  "## Blocos (telas prontas)",
  "",
  ...blocks.map((b) => `- ${b.title} (\`${b.add}\`): ${b.description} Usa ${b.uses.join(", ")}.`),
  "",
  `- [Catálogo completo para LLMs](${HOME}/llms-full.txt): props e exemplo de cada componente`,
  `- [Registry JSON](${HOME}/registry.json): compatível com \`npx shadcn add ${HOME}/r/<nome>.json\``,
  "",
  ...Object.entries(byGroup).flatMap(([g, list]) => [
    `## ${g}`,
    "",
    ...list.map((c) => `- [${c.name}](${c.docs ?? HOME}): ${c.description.split("\n")[0]}`),
    "",
  ]),
].join("\n");

const full = [
  short,
  "---",
  "",
  RULES_MD,
  "---",
  "",
  ...blocks.flatMap((b) => [
    `## Bloco: ${b.title}`,
    "",
    b.description,
    "",
    b.add,
    "",
    "```tsx",
    b.source.trim(),
    "```",
    "",
  ]),
  ...registry.components.flatMap((c) => [
    `## ${c.name}`,
    "",
    c.description,
    "",
    c.import,
    ...(c.cssImport ? [`\`${c.cssImport}\` (com \`@juninmd/sonido/css/base.css\`)`] : []),
    ...(c.parent ? [`Parte de \`${c.parent}\`.`] : []),
    ...(c.subcomponents?.length ? [`Subcomponentes: ${c.subcomponents.map((s) => `\`${s}\``).join(", ")}.`] : []),
    ...(c.slots?.length ? [`Slots (\`data-slot\`): ${c.slots.map((s) => `\`${s}\``).join(", ")}.`] : []),
    "",
    "| Prop | Tipo | Obrigatória | Descrição |",
    "| --- | --- | --- | --- |",
    ...c.props.map(
      (p) =>
        `| ${p.name} | \`${p.type.replace(/\|/g, "\\|")}\` | ${p.required ? "sim" : ""} | ${p.description.replace(/\n/g, " ")} |`,
    ),
    "",
    ...(c.example ? ["```tsx", c.example.trim(), "```", ""] : []),
  ]),
].join("\n");

const pub = join(ROOT, "public");
mkdirSync(join(pub, "r"), { recursive: true });
writeFileSync(join(pub, "llms.txt"), short);
writeFileSync(join(pub, "ui-rules.md"), RULES_MD);
writeFileSync(join(pub, "llms-full.txt"), full);

// ---- Registry no formato do shadcn -----------------------------------------------------------
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const items = [];
for (const c of registry.components.filter((x) => x.example)) {
  const item = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: kebab(c.name),
    type: "registry:block",
    title: c.name,
    description: c.description.split("\n")[0],
    dependencies: [pkg.name],
    files: [{ path: `components/sonido/${kebab(c.name)}-demo.tsx`, type: "registry:component", content: c.example }],
  };
  writeFileSync(join(pub, "r", `${item.name}.json`), JSON.stringify(item, null, 2));
  const { files, ...rest } = item;
  items.push({ ...rest, files: files.map(({ content, ...f }) => f) });
}
const shared = blockManifest.shared.map((f) => ({
  path: `components/sonido/blocks/${f}`,
  type: f.endsWith(".css") ? "registry:file" : "registry:component",
  target: `components/sonido/blocks/${f}`,
  content: readFileSync(join(BLK, f), "utf8"),
}));
for (const b of blocks) {
  const item = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: `block-${b.name}`,
    type: "registry:block",
    title: b.title,
    description: b.description,
    dependencies: [pkg.name],
    files: [
      {
        path: `components/sonido/blocks/${b.file}`,
        type: "registry:component",
        target: `components/sonido/blocks/${b.file}`,
        content: b.source,
      },
      ...shared,
    ],
  };
  writeFileSync(join(pub, "r", `${item.name}.json`), JSON.stringify(item, null, 2));
  const { files, ...rest } = item;
  items.push({ ...rest, files: files.map(({ content, ...f }) => f) });
}
writeFileSync(
  join(pub, "registry.json"),
  JSON.stringify(
    { $schema: "https://ui.shadcn.com/schema/registry.json", name: "sonido", homepage: HOME, items },
    null,
    2,
  ),
);

console.log(
  `registry: ${registry.components.length} componentes, ${registry.utilities.length} utilitários, ${Object.keys(themes).length} temas, ${blocks.length} blocos, ${items.length} itens shadcn`,
);
