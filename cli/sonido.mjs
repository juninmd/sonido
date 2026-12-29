#!/usr/bin/env node
// CLI do Sonido (sem dependências). Rode: npx @juninmd/sonido <comando>
import { spawn, spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { classify, LOCK_FILE, readLock, sha, unifiedDiff, writeLock } from "./sync.mjs";

const PKG = join(dirname(fileURLToPath(import.meta.url)), "..");
const BLOCKS = join(PKG, "blocks");
const DIST = join(PKG, "dist");
const COMPONENTS = join(PKG, "src/components");
const UTILS = join(PKG, "src/utils");
const manifest = JSON.parse(readFileSync(join(BLOCKS, "blocks.json"), "utf8"));
const version = JSON.parse(readFileSync(join(PKG, "package.json"), "utf8")).version;

const HELP = `sonido ${version}

Uso: npx @juninmd/sonido <comando> [opções]

  create <pasta>          Cria um app completo (Vite + React + TS): casca responsiva com barra
                          lateral, rotas, painel, clientes, checkout, preços, configurações,
                          login e 404. Pronto para npm install && npm run dev.
  init                    Cria src/sonido.tsx (provider, estilos, tema) e o components.json.
  add <nome...>           Copia componentes (button, dialog, data-table...) ou blocos prontos
                          para o seu projeto, com as dependências. O código vira seu.
  list                    Lista os blocos e os componentes.
  diff [nome...]          Mostra o que mudou no pacote desde o seu add (sem nome: tudo que o lock registra).
  update [nome...]        Atualiza o que você não editou; arquivos editados ficam como estão (use --force).
  theme <#hex>            Gera um tema com contraste AA a partir da cor da marca.
  tokens                  Exporta os tokens (dtcg para Figma, tailwind ou css).
  mcp                     Inicia o servidor MCP para agentes.
  lint [pasta...]         Confere a UI do seu código: espaço fora da escala, texto < 13px,
                          transition: all, botão sem type, enfeites, larguras que vazam.
  rules                   Imprime as regras de UI (cole no AGENTS.md ou CLAUDE.md do app).

Opções:
  --dir <pasta>           Pasta de destino (init: src, add: src/blocks; componentes: aliases.ui).
  --force                 Sobrescreve arquivos que já existem.
  --title <texto>         create: nome do app na barra lateral e no título (padrão: a pasta).
  --theme <id>            Tema inicial do create/init: um dos 10 temas ou auto (segue o sistema). Padrão: dark.
  --locale <id>           Idioma do create/init: pt-BR, en-US ou es (padrão: pt-BR).
  --mode dark|light       Base do tema gerado (padrão: dark).
  --name <id>             Nome do tema gerado (padrão: minha-marca).
  --format dtcg|tailwind|css   Formato dos tokens (padrão: dtcg).
  --out <arquivo>         Grava em arquivo em vez de imprimir.
  --json                  lint: saída em JSON.
  --strict                lint: avisos também quebram (código de saída 1).
`;

const fail = (msg) => {
  process.stderr.write(`sonido: ${msg}\n`);
  process.exit(1);
};

const VALUE_OPTIONS = ["dir", "title", "theme", "locale", "mode", "name", "format", "out"];

function parse(argv) {
  const args = [];
  const opts = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--force" || a === "-f") opts.force = true;
    else if (a === "--json") opts.json = true;
    else if (a === "--strict") opts.strict = true;
    else if (a === "--help" || a === "-h") opts.help = true;
    else if (a === "--version" || a === "-v") opts.version = true;
    else if (a.startsWith("--")) {
      const body = a.slice(2);
      const eq = body.indexOf("=");
      const name = eq === -1 ? body : body.slice(0, eq);
      // Opção errada ou sem valor para aqui: ignorada, ela engolia o argumento seguinte ou caía no padrão calada.
      if (!VALUE_OPTIONS.includes(name)) fail(`opção "--${name}" não existe. Veja: sonido --help.`);
      const value = eq === -1 ? argv[++i] : body.slice(eq + 1);
      if (!value || (eq === -1 && value.startsWith("--"))) fail(`--${name} precisa de um valor.`);
      opts[name] = value;
    } else args.push(a);
  }
  return { cmd: args.shift(), args, opts };
}

const cwd = process.cwd();
const rel = (p) => relative(cwd, p) || ".";

// Valores vindos da linha de comando entram em index.html/src/sonido.tsx/App.tsx/CSS gerado:
// tema e nome de tema são slugs (sem aspas/espaço, sem quebrar atributo ou string),
// locale é BCP47 das bases com mensagens embutidas (pt, en, es). Inválido sai com código 1.
const THEMES = [
  "dark",
  "light",
  "hueco-mundo",
  "canto",
  "canto-claro",
  "dracula",
  "glass",
  "aurora",
  "papel",
  "papel-escuro",
];
const THEME_SLUG = /^[a-z][a-z0-9-]*$/;
const LOCALE_RE = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/;
const LOCALE_BASES = ["pt", "en", "es"];

function checkTheme(value) {
  const v = String(value ?? "");
  if (v === "auto" || THEME_SLUG.test(v)) return v;
  fail(`--theme "${v}" inválido. Temas: ${THEMES.join(", ")}, auto ou nome personalizado em slug (ex.: minha-marca).`);
}

function checkThemeName(value) {
  const v = String(value ?? "");
  if (THEME_SLUG.test(v)) return v;
  fail(
    `--name "${v}" inválido. Use um slug /^[a-z][a-z0-9-]*$/ (ex.: minha-marca). Temas embutidos: ${THEMES.join(", ")}.`,
  );
}

function checkLocale(value) {
  const v = String(value ?? "");
  let intlOk = true;
  try {
    new Intl.Locale(v);
  } catch {
    intlOk = false;
  }
  if (intlOk && LOCALE_RE.test(v) && LOCALE_BASES.includes(v.split("-")[0].toLowerCase())) return v;
  fail(`--locale "${v}" inválido. Idiomas suportados: pt-BR, en-US ou es (bases pt, en e es, ex.: es-AR).`);
}

const escapeHtmlText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function write(file, content, force, log) {
  if (existsSync(file) && !force) {
    log.push(`  pulado   ${rel(file)} (já existe; use --force)`);
    return false;
  }
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  log.push(`  criado   ${rel(file)}`);
  return true;
}

function out(text, file) {
  if (!file) return process.stdout.write(text.endsWith("\n") ? text : `${text}\n`);
  mkdirSync(dirname(resolve(file)), { recursive: true });
  writeFileSync(resolve(file), text);
  process.stdout.write(`criado ${file}\n`);
}

const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const componentNames = () =>
  existsSync(COMPONENTS)
    ? readdirSync(COMPONENTS, { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => d.name)
        .sort()
    : [];
const findBlockOrNull = (name) =>
  manifest.blocks.find((x) => x.name === name || x.export.toLowerCase() === name.toLowerCase()) ?? null;
const findComponent = (name) => componentNames().find((c) => c === name || kebab(c) === name.toLowerCase()) ?? null;

function findBlock(name) {
  const b = findBlockOrNull(name);
  if (!b) fail(`o bloco "${name}" não existe. Blocos: ${manifest.blocks.map((x) => x.name).join(", ")}.`);
  return b;
}

/** Telas que o create copia para o app. */
const APP_BLOCKS = ["app-shell", "dashboard", "customers", "checkout-pix", "pricing", "settings", "login", "not-found"];

// ---- components.json ------------------------------------------------------------------------------
const CONFIG_FILE = "components.json";
const DEFAULT_CONFIG = {
  $schema: "https://juninmd.github.io/sonido/schema.json",
  style: "default",
  tsx: true,
  prefix: "sn-",
  theme: "dark",
  css: "src/styles/sonido.css",
  aliases: { components: "@/components", ui: "@/components/ui", hooks: "@/hooks", utils: "@/lib/sonido" },
};
function readConfig() {
  const f = join(cwd, CONFIG_FILE);
  if (!existsSync(f)) return null;
  try {
    const c = JSON.parse(readFileSync(f, "utf8"));
    return { ...DEFAULT_CONFIG, ...c, aliases: { ...DEFAULT_CONFIG.aliases, ...c.aliases } };
  } catch (e) {
    fail(`${CONFIG_FILE} inválido: ${e.message}`);
  }
}
/** "@/components/ui" → src/components/ui (o "@/" e o "~/" apontam para src, como no tsconfig do shadcn). */
const aliasDir = (alias) => resolve(cwd, alias.replace(/^[@~]\//, "src/"));
const isAlias = (alias) => /^[@~]\//.test(alias);

// ---- Dependências de um componente -----------------------------------------------------------------
function scanImports(file) {
  const src = readFileSync(file, "utf8");
  return [...src.matchAll(/from "([^"]+)"|import "([^"]+)"/g)].map((m) => m[1] ?? m[2]);
}
function resolveComponents(names) {
  const comps = new Set();
  const utils = new Set();
  const npm = new Set();
  const visitUtil = (u) => {
    if (utils.has(u)) return;
    utils.add(u);
    const f = [".ts", ".tsx"].map((e) => join(UTILS, u + e)).find(existsSync);
    if (!f) return;
    for (const i of scanImports(f)) if (i.startsWith("./")) visitUtil(i.slice(2));
  };
  const visit = (c) => {
    if (comps.has(c)) return;
    comps.add(c);
    for (const f of readdirSync(join(COMPONENTS, c)).filter((n) => /\.tsx?$/.test(n))) {
      for (const i of scanImports(join(COMPONENTS, c, f))) {
        if (i.startsWith("../../utils/")) visitUtil(i.slice("../../utils/".length));
        else if (i.startsWith("../../")) continue;
        else if (i.startsWith("../")) visit(i.slice(3).split("/")[0]);
        else if (!i.startsWith(".") && !/^react(-dom)?(\/|$)/.test(i)) npm.add(i);
      }
    }
  };
  for (const n of names) visit(n);
  return { comps: [...comps], utils: [...utils], npm: [...npm] };
}

const KEEP = /^sn-(visually-hidden|theme-|m-)/;
function rewrite(src, { utilsImport, prefix }) {
  let out = src.replace(/(["'])\.\.\/\.\.\/utils\/([\w-]+)\1/g, (_m, q, u) => `${q}${utilsImport(u)}${q}`);
  if (prefix && prefix !== "sn-") {
    // Troca o prefixo das classes (".sn-x", "sn-x"), mas não dos tokens (--sn-*) nem dos utilitários globais.
    out = out.replace(/(?<![-\w])sn-([a-z][\w-]*)/g, (m, rest) => (KEEP.test(m) ? m : `${prefix}${rest}`));
  }
  return out;
}

async function toJs(file, src) {
  let ts;
  try {
    ts = createRequire(join(cwd, "package.json"))("typescript");
  } catch {
    fail('"tsx": false precisa do pacote typescript no projeto para converter os arquivos (npm i -D typescript).');
  }
  const r = ts.transpileModule(src, {
    compilerOptions: { jsx: ts.JsxEmit.Preserve, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
    fileName: file,
  });
  return r.outputText;
}

/** Os arquivos que o `add` grava hoje para esses componentes (já com prefixo, aliases e js aplicados). */
async function componentFiles(names, opts) {
  const cfg = readConfig() ?? DEFAULT_CONFIG;
  const ui = opts.dir ? resolve(opts.dir) : aliasDir(cfg.aliases.ui);
  const utilsDir = aliasDir(cfg.aliases.utils);
  const { comps, utils, npm } = resolveComponents(names);
  const utilsImport = (u) =>
    isAlias(cfg.aliases.utils)
      ? `${cfg.aliases.utils}/${u}`
      : relative(join(ui, "X"), join(utilsDir, u)).replace(/\\/g, "/");
  const ext = (f) => (cfg.tsx === false ? f.replace(/\.tsx$/, ".jsx").replace(/\.ts$/, ".js") : f);
  const files = [];
  for (const c of comps) {
    for (const f of readdirSync(join(COMPONENTS, c))) {
      let src = rewrite(readFileSync(join(COMPONENTS, c, f), "utf8"), { utilsImport, prefix: cfg.prefix });
      if (cfg.tsx === false && /\.tsx?$/.test(f)) src = await toJs(f, src);
      files.push({ file: join(ui, c, ext(f)), src });
    }
  }
  for (const u of utils) {
    const f = [".ts", ".tsx"].map((e) => u + e).find((n) => existsSync(join(UTILS, n)));
    if (!f) continue;
    let src = rewrite(readFileSync(join(UTILS, f), "utf8"), { utilsImport: (x) => `./${x}`, prefix: cfg.prefix });
    if (cfg.tsx === false) src = await toJs(f, src);
    files.push({ file: join(utilsDir, ext(f)), src });
  }
  return { comps, utils, npm, ui, cfg, files };
}

const lockKey = (file) => rel(file).replace(/\\/g, "/");

async function addComponents(names, opts, log) {
  const plan = await componentFiles(names, opts);
  const lock = readLock(cwd);
  for (const { file, src } of plan.files) if (write(file, src, opts.force, log)) lock.files[lockKey(file)] = sha(src);
  const dirs = { ...lock.dirs };
  for (const n of names) {
    if (opts.dir) dirs[n] = lockKey(plan.ui);
    else delete dirs[n];
  }
  writeLock(cwd, { ...lock, version, components: [...lock.components, ...names], dirs });
  return plan;
}

/** Estado de cada arquivo registrado frente ao que o pacote gera hoje. */
async function syncPlan(names, opts) {
  const lock = readLock(cwd);
  const wanted = names.map((n) => findComponent(n) ?? fail(`"${n}" não é um componente. Veja: sonido list.`));
  const targets = wanted.length ? wanted : lock.components.filter((c) => findComponent(c));
  if (!targets.length) fail(`nada registrado em ${LOCK_FILE}. Rode sonido add <componente> antes, ou passe os nomes.`);
  // Cada componente é conferido na pasta em que o add o gravou (--dir), não na pasta padrão.
  const byDir = new Map();
  for (const t of targets) {
    const dir = opts.dir ?? lock.dirs[t];
    byDir.set(dir, [...(byDir.get(dir) ?? []), t]);
  }
  const items = new Map();
  for (const [dir, group] of byDir) {
    const { files } = await componentFiles(group, { ...opts, dir });
    for (const { file, src } of files) {
      const key = lockKey(file);
      const local = existsSync(file) ? readFileSync(file, "utf8") : null;
      items.set(key, { file, key, src, local, state: classify({ local, next: src, base: lock.files[key] }) });
    }
  }
  return { lock, targets, items: [...items.values()] };
}

const commands = {
  list() {
    const w = Math.max(...manifest.blocks.map((b) => b.name.length));
    process.stdout.write("Blocos (telas prontas):\n");
    for (const b of manifest.blocks) process.stdout.write(`  ${b.name.padEnd(w)}  ${b.title}: ${b.description}\n`);
    const comps = componentNames().map(kebab);
    if (comps.length) process.stdout.write(`\nComponentes (${comps.length}):\n  ${comps.join(", ")}\n`);
    process.stdout.write(`\nCopie com: npx @juninmd/sonido add ${manifest.blocks[0].name} button dialog\n`);
  },

  async diff(names, opts) {
    const { lock, items } = await syncPlan(names, opts);
    const label = {
      igual: "igual",
      atualizar: "atualização disponível",
      editado: "editado por você",
      "sem-registro": "sem registro (não dá para saber se você editou)",
      ausente: "ausente",
    };
    process.stdout.write(`Pacote ${lock.version ?? "?"} (no add) → ${version} (instalado)\n`);
    for (const it of items) {
      process.stdout.write(`  ${label[it.state].padEnd(24)} ${it.key}\n`);
      if (it.state === "igual" || it.state === "ausente") continue;
      const d = unifiedDiff(it.local, it.src, it.key);
      if (d) process.stdout.write(`${d.split("\n").slice(0, 60).join("\n")}\n`);
    }
    const n = items.filter((i) => i.state === "atualizar").length;
    process.stdout.write(
      `\n${n ? `${n} arquivo(s) podem ser atualizados com sonido update.` : "Nada para atualizar sem sobrescrever edições."}\n`,
    );
  },

  async update(names, opts) {
    const { lock, items } = await syncPlan(names, opts);
    const files = { ...lock.files };
    const skipped = [];
    let done = 0;
    for (const it of items) {
      const apply = it.state === "atualizar" || it.state === "ausente" || (opts.force && it.state !== "igual");
      if (apply) {
        mkdirSync(dirname(it.file), { recursive: true });
        writeFileSync(it.file, it.src);
        done++;
        process.stdout.write(`  atualizado ${it.key}\n`);
      } else if (it.state !== "igual") skipped.push(it);
      if (apply || it.state === "igual") files[it.key] = sha(it.src);
    }
    writeLock(cwd, { ...lock, version, files });
    for (const it of skipped)
      process.stdout.write(
        `  pulado     ${it.key} (${it.state === "editado" ? "você editou" : "sem registro"}; rode sonido diff ou use --force)\n`,
      );
    process.stdout.write(`\n${done} arquivo(s) atualizado(s), ${skipped.length} pulado(s).\n`);
  },

  async add(names, opts) {
    if (!names.length)
      fail("diga o que copiar. Ex.: sonido add button dialog ou sonido add dashboard (veja: sonido list)");
    const asBlocks = [];
    const asComps = [];
    for (const n of names) {
      if (n === "all") asBlocks.push(...manifest.blocks.map((b) => b.name));
      else if (findBlockOrNull(n)) asBlocks.push(n);
      else if (findComponent(n)) asComps.push(findComponent(n));
      else
        fail(
          `"${n}" não é bloco nem componente. Blocos: ${manifest.blocks.map((x) => x.name).join(", ")}. Componentes: sonido list.`,
        );
    }
    if (asComps.length) {
      const log = [];
      const { comps, npm, ui, cfg } = await addComponents(asComps, opts, log);
      const extra = comps.filter((c) => !asComps.includes(c));
      process.stdout.write(
        `${log.join("\n")}\n\n${comps.length} componente(s)${extra.length ? ` (dependências: ${extra.map(kebab).join(", ")})` : ""} em ${rel(ui)}.${npm.length ? `\nInstale também: npm i ${npm.join(" ")}` : ""}\n${readConfig() ? "" : "Sem components.json: usei o padrão. Rode sonido init para criar um.\n"}Use:\n  import { ${asComps[0]} } from "${opts.dir ? `./${lockKey(ui)}` : cfg.aliases.ui}/${asComps[0]}";\n`,
      );
    }
    if (!asBlocks.length) return;
    const dir = resolve(opts.dir ?? "src/blocks");
    const log = [];
    const blocks = asBlocks.map(findBlock);
    for (const f of manifest.shared) write(join(dir, f), readFileSync(join(BLOCKS, f), "utf8"), opts.force, log);
    for (const b of blocks) write(join(dir, b.file), readFileSync(join(BLOCKS, b.file), "utf8"), opts.force, log);
    const first = blocks[0];
    process.stdout.write(
      `${log.join("\n")}\n\nPronto. Use:\n  import { ${first.export} } from "./${relative(join(cwd, "src"), dir) || "."}/${first.file.replace(/\.tsx$/, "")}";\n`,
    );
  },

  create([name], opts) {
    if (!name) fail("passe a pasta do app. Ex.: npx @juninmd/sonido create meu-app");
    const target = resolve(name);
    if (existsSync(target) && readdirSync(target).length && !opts.force)
      fail(`${rel(target)} já existe e não está vazia. Use outra pasta ou --force.`);
    const theme = checkTheme(opts.theme ?? "dark");
    const locale = checkLocale(opts.locale ?? "pt-BR");
    const slug =
      basename(target)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^a-z0-9-]+/g, "-")
        .replace(/^-+|-+$/g, "") || "meu-app";
    // O título vai para o HTML (<title>), para uma string JS (BRAND em App.tsx) e para o README:
    // controles/newline são trocados por espaço (newline quebraria a string) e cada destino
    // recebe a forma escapada dele, sem confiar no texto cru.
    // biome-ignore lint/suspicious/noControlCharactersInRegex: o título vem do usuário e controles/newline precisam sair antes do HTML/JS gerado
    const title = String(opts.title ?? basename(target)).replace(/[\u0000-\u001f\u007f]/g, " ");
    const titleHtml = escapeHtmlText(title);
    const titleJs = JSON.stringify(title).slice(1, -1);
    const vars = {
      name: slug,
      title,
      lang: locale,
      themeAttr: theme === "auto" ? "" : ` data-theme="${theme}"`,
    };
    const fill = (text, file) => {
      const titleFor = file === "index.html" ? titleHtml : file === "App.tsx" ? titleJs : title;
      const out = text.replace(/\{\{(\w+)\}\}/g, (m, k) => (k === "title" ? titleFor : (vars[k] ?? m)));
      // O index.html do modelo é HTML válido (passa no lint): idioma e tema trocados aqui.
      return file === "index.html"
        ? out.replace('lang="pt-BR"', `lang="${vars.lang}"`).replace(' data-theme="dark"', vars.themeAttr)
        : out;
    };
    const log = [];
    const copyDir = (from, to) => {
      for (const d of readdirSync(from, { withFileTypes: true })) {
        const src = join(from, d.name);
        const dest = join(to, d.name === "gitignore" ? ".gitignore" : d.name);
        if (d.isDirectory()) copyDir(src, dest);
        else write(dest, fill(readFileSync(src, "utf8"), d.name), true, log);
      }
    };
    copyDir(join(PKG, "templates/app"), target);

    // Versões das dependências: as mesmas com que o Sonido é testado.
    const own = JSON.parse(readFileSync(join(PKG, "package.json"), "utf8"));
    const pick = (names) => Object.fromEntries(names.map((n) => [n, own.devDependencies[n]]));
    const appPkg = JSON.parse(readFileSync(join(target, "package.json"), "utf8"));
    appPkg.dependencies = { "@juninmd/sonido": `^${version}`, ...pick(["react", "react-dom"]) };
    appPkg.devDependencies = pick([
      "@types/node",
      "@types/react",
      "@types/react-dom",
      "@vitejs/plugin-react",
      "typescript",
      "vite",
    ]);
    writeFileSync(join(target, "package.json"), `${JSON.stringify(appPkg, null, 2)}\n`);

    const self = fileURLToPath(import.meta.url);
    const sub = (...a) => {
      const r = spawnSync(process.execPath, [self, ...a, "--force"], { cwd: target, encoding: "utf8" });
      if (r.status !== 0) fail(r.stderr || `falhou: sonido ${a.join(" ")}`);
    };
    sub("init", "--theme", theme, "--locale", locale);
    sub("add", ...APP_BLOCKS);
    write(join(target, "AGENTS.md"), readFileSync(join(PKG, "cli/ui-rules.md"), "utf8"), true, log);
    process.stdout.write(
      `${log.join("\n")}\n  criado   ${rel(join(target, "src/sonido.tsx"))}, components.json e ${APP_BLOCKS.length} telas em ${rel(join(target, "src/blocks"))}\n\nApp pronto. Rode:\n  cd ${rel(target)}\n  npm install\n  npm run dev\n\nRotas: / (painel), /clientes, /checkout, /precos, /configuracoes, /entrar e 404.\nTela nova: uma linha em ROUTES e outra em LINKS, em src/App.tsx.\n`,
    );
  },

  init(_args, opts) {
    const dir = resolve(opts.dir ?? "src");
    const theme = checkTheme(opts.theme ?? "dark");
    const locale = checkLocale(opts.locale ?? "pt-BR");
    const log = [];
    write(
      join(dir, "sonido.tsx"),
      `// Gerado por "npx @juninmd/sonido init". Envolva o app: <Sonido><App /></Sonido>
import "@juninmd/sonido/styles.css";
${
  theme === "auto"
    ? `import { followSystemTheme, SonidoProvider } from "@juninmd/sonido";
import type { ReactNode } from "react";

// Segue o claro/escuro do sistema e troca na hora quando ele muda.
followSystemTheme();
`
    : `import { SonidoProvider } from "@juninmd/sonido";
import type { ReactNode } from "react";

if (typeof document !== "undefined" && !document.documentElement.dataset.theme) {
  document.documentElement.dataset.theme = "${theme}";
}
`
}
export function Sonido({ children }: { children: ReactNode }) {
  return <SonidoProvider locale="${locale}">{children}</SonidoProvider>;
}
`,
      opts.force,
      log,
    );
    const cfg = { ...DEFAULT_CONFIG, theme };
    write(join(cwd, CONFIG_FILE), `${JSON.stringify(cfg, null, 2)}\n`, opts.force, log);
    const tokens = join(DIST, "tokens.css");
    if (existsSync(tokens))
      write(
        resolve(cwd, cfg.css),
        `/* Tokens e os 10 temas do Sonido. Usados pelos componentes copiados com "sonido add". sonido-lint-ignore-file: as cores cruas dos temas moram aqui. */\n${readFileSync(tokens, "utf8")}`,
        opts.force,
        log,
      );
    const pkgFile = join(cwd, "package.json");
    const deps = existsSync(pkgFile) ? JSON.parse(readFileSync(pkgFile, "utf8")) : {};
    const has = { ...deps.dependencies, ...deps.devDependencies }["@juninmd/sonido"];
    process.stdout.write(
      `${log.join("\n")}\n\n${has ? "" : "Instale o pacote: npm i @juninmd/sonido\n"}Envolva o app com <Sonido> e use os componentes:\n  import { Button } from "@juninmd/sonido";\n\nPróximos passos:\n  npx @juninmd/sonido add button dialog  código dos componentes no seu projeto\n  npx @juninmd/sonido add dashboard    tela pronta\n  npx @juninmd/sonido theme "#0ea5e9"  tema da sua marca\n`,
    );
  },

  async theme([accent], opts) {
    if (!accent || !/^#?(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(accent))
      fail('passe a cor da marca em hex. Ex.: sonido theme "#0ea5e9"');
    const name = checkThemeName(opts.name ?? "minha-marca");
    const mode = opts.mode ?? "dark";
    if (mode !== "dark" && mode !== "light") fail(`--mode "${mode}" inválido. Use dark ou light.`);
    const { createTheme, themeToCss, contrastRatio } = await import(pathToFileURL(join(DIST, "theme.js")).href);
    const hex = accent.startsWith("#") ? accent : `#${accent}`;
    const v = createTheme({ accent: hex, mode });
    const r = (a, b) => contrastRatio(v[a], v[b]).toFixed(1);
    const css = `/* Tema "${name}" gerado por: npx @juninmd/sonido theme ${hex}
 * Contraste: texto ${r("--sn-color-text", "--sn-color-surface")}:1, ação ${r("--sn-color-accent", "--sn-color-surface")}:1, texto sobre ação ${r("--sn-color-on-accent", "--sn-color-accent")}:1
 * Ative com: document.documentElement.dataset.theme = "${name}" */
${themeToCss(v, `:root[data-theme="${name}"]`)}
`;
    out(css, opts.out);
  },

  tokens(_args, opts) {
    const format = opts.format ?? "dtcg";
    const files = { dtcg: "tokens.json", tailwind: "tailwind.css", css: "tokens.css" };
    if (!files[format]) fail(`formato "${format}" não existe. Use: dtcg, tailwind ou css.`);
    const src = join(DIST, files[format]);
    if (!existsSync(src)) fail(`${src} não existe. Rode "npm run build" no repositório do Sonido.`);
    if (opts.out) {
      mkdirSync(dirname(resolve(opts.out)), { recursive: true });
      copyFileSync(src, resolve(opts.out));
      process.stdout.write(`criado ${opts.out}\n`);
    } else process.stdout.write(readFileSync(src, "utf8"));
  },

  async lint(args, opts) {
    const { lintPaths, formatFindings } = await import("./lint.mjs");
    const paths = (args.length ? args : ["src"]).map((p) => resolve(p));
    for (const p of paths) if (!existsSync(p)) fail(`${rel(p)} não existe.`);
    const findings = lintPaths(paths).map((f) => ({ ...f, file: rel(f.file) }));
    process.stdout.write(opts.json ? `${JSON.stringify(findings, null, 2)}\n` : `${formatFindings(findings)}\n`);
    const errors = findings.filter((f) => f.level === "error").length;
    if (errors || (opts.strict && findings.length)) process.exitCode = 1;
  },

  rules(_args, opts) {
    out(readFileSync(join(PKG, "cli/ui-rules.md"), "utf8"), opts.out);
  },

  mcp() {
    const child = spawn(process.execPath, [join(PKG, "mcp/server.mjs")], { stdio: "inherit" });
    child.on("exit", (code) => process.exit(code ?? 0));
  },
};

const { cmd, args, opts } = parse(process.argv.slice(2));
if (opts.version) process.stdout.write(`${version}\n`);
else if (!cmd || opts.help || cmd === "help") process.stdout.write(HELP);
else if (cmd === "version") process.stdout.write(`${version}\n`);
else if (!commands[cmd]) fail(`comando "${cmd}" não existe.\n\n${HELP}`);
else await commands[cmd](args, opts);
