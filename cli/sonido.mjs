#!/usr/bin/env node
// CLI do Sonido (sem dependências). Rode: npx @juninmd/sonido <comando>
import { spawn } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const PKG = join(dirname(fileURLToPath(import.meta.url)), "..");
const BLOCKS = join(PKG, "blocks");
const DIST = join(PKG, "dist");
const manifest = JSON.parse(readFileSync(join(BLOCKS, "blocks.json"), "utf8"));
const version = JSON.parse(readFileSync(join(PKG, "package.json"), "utf8")).version;

const HELP = `sonido ${version}

Uso: npx @juninmd/sonido <comando> [opções]

  init                    Cria src/sonido.tsx com o provider, os estilos e o tema.
  add <bloco...>          Copia blocos prontos para src/blocks (o código vira seu).
  list                    Lista os blocos.
  theme <#hex>            Gera um tema com contraste AA a partir da cor da marca.
  tokens                  Exporta os tokens (dtcg para Figma, tailwind ou css).
  mcp                     Inicia o servidor MCP para agentes.
  lint [pasta...]         Confere a UI do seu código: espaço fora da escala, texto < 13px,
                          transition: all, botão sem type, enfeites, larguras que vazam.
  rules                   Imprime as regras de UI (cole no AGENTS.md ou CLAUDE.md do app).

Opções:
  --dir <pasta>           Pasta de destino (init: src, add: src/blocks).
  --force                 Sobrescreve arquivos que já existem.
  --theme <id>            Tema inicial do init: um dos 8 temas ou auto (segue o sistema). Padrão: dark.
  --locale <id>           Idioma do init: pt-BR, en-US ou es (padrão: pt-BR).
  --mode dark|light       Base do tema gerado (padrão: dark).
  --name <id>             Nome do tema gerado (padrão: minha-marca).
  --format dtcg|tailwind|css   Formato dos tokens (padrão: dtcg).
  --out <arquivo>         Grava em arquivo em vez de imprimir.
  --json                  lint: saída em JSON.
  --strict                lint: avisos também quebram (código de saída 1).
`;

function parse(argv) {
  const args = [];
  const opts = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--force" || a === "-f") opts.force = true;
    else if (a === "--json") opts.json = true;
    else if (a === "--strict") opts.strict = true;
    else if (a === "--help" || a === "-h") opts.help = true;
    else if (a.startsWith("--")) {
      const [k, v] = a.slice(2).split("=");
      opts[k] = v ?? argv[++i];
    } else args.push(a);
  }
  return { cmd: args.shift(), args, opts };
}

const cwd = process.cwd();
const rel = (p) => relative(cwd, p) || ".";
const fail = (msg) => {
  process.stderr.write(`sonido: ${msg}\n`);
  process.exit(1);
};

function write(file, content, force, log) {
  if (existsSync(file) && !force) {
    log.push(`  pulado   ${rel(file)} (já existe; use --force)`);
    return;
  }
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  log.push(`  criado   ${rel(file)}`);
}

function out(text, file) {
  if (!file) return process.stdout.write(text.endsWith("\n") ? text : `${text}\n`);
  mkdirSync(dirname(resolve(file)), { recursive: true });
  writeFileSync(resolve(file), text);
  process.stdout.write(`criado ${file}\n`);
}

function findBlock(name) {
  const b = manifest.blocks.find((x) => x.name === name || x.export.toLowerCase() === name.toLowerCase());
  if (!b) fail(`o bloco "${name}" não existe. Blocos: ${manifest.blocks.map((x) => x.name).join(", ")}.`);
  return b;
}

const commands = {
  list() {
    const w = Math.max(...manifest.blocks.map((b) => b.name.length));
    for (const b of manifest.blocks) process.stdout.write(`${b.name.padEnd(w)}  ${b.title}: ${b.description}\n`);
    process.stdout.write(`\nCopie com: npx @juninmd/sonido add ${manifest.blocks[0].name}\n`);
  },

  add(names, opts) {
    if (!names.length) fail("diga quais blocos. Ex.: sonido add dashboard login (veja: sonido list)");
    const dir = resolve(opts.dir ?? "src/blocks");
    const log = [];
    const blocks = (names.includes("all") ? manifest.blocks.map((b) => b.name) : names).map(findBlock);
    for (const f of manifest.shared) write(join(dir, f), readFileSync(join(BLOCKS, f), "utf8"), opts.force, log);
    for (const b of blocks) write(join(dir, b.file), readFileSync(join(BLOCKS, b.file), "utf8"), opts.force, log);
    const first = blocks[0];
    process.stdout.write(
      `${log.join("\n")}\n\nPronto. Use:\n  import { ${first.export} } from "./${relative(join(cwd, "src"), dir) || "."}/${first.file.replace(/\.tsx$/, "")}";\n`,
    );
  },

  init(_args, opts) {
    const dir = resolve(opts.dir ?? "src");
    const theme = opts.theme ?? "dark";
    const locale = opts.locale ?? "pt-BR";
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
    const pkgFile = join(cwd, "package.json");
    const deps = existsSync(pkgFile) ? JSON.parse(readFileSync(pkgFile, "utf8")) : {};
    const has = { ...deps.dependencies, ...deps.devDependencies }["@juninmd/sonido"];
    process.stdout.write(
      `${log.join("\n")}\n\n${has ? "" : "Instale o pacote: npm i @juninmd/sonido\n"}Envolva o app com <Sonido> e use os componentes:\n  import { Button } from "@juninmd/sonido";\n\nPróximos passos:\n  npx @juninmd/sonido add dashboard    tela pronta\n  npx @juninmd/sonido theme "#0ea5e9"  tema da sua marca\n`,
    );
  },

  async theme([accent], opts) {
    if (!accent || !/^#?[0-9a-f]{6}$/i.test(accent)) fail('passe a cor da marca em hex. Ex.: sonido theme "#0ea5e9"');
    const { createTheme, themeToCss, contrastRatio } = await import(pathToFileURL(join(DIST, "theme.js")).href);
    const hex = accent.startsWith("#") ? accent : `#${accent}`;
    const name = opts.name ?? "minha-marca";
    const v = createTheme({ accent: hex, mode: opts.mode === "light" ? "light" : "dark" });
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
if (!cmd || opts.help || cmd === "help") process.stdout.write(HELP);
else if (cmd === "--version" || cmd === "-v" || cmd === "version") process.stdout.write(`${version}\n`);
else if (!commands[cmd]) fail(`comando "${cmd}" não existe.\n\n${HELP}`);
else await commands[cmd](args, opts);
