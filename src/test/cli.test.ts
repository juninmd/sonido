/// <reference types="node" />
import { execSync, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { lintSource } from "../../cli/lint.mjs";
import { buildDtcg, buildTailwind, parseThemes } from "../../scripts/build-tokens.mjs";
import { oklchToHexCss } from "../../scripts/lib/oklch.mjs";

const ROOT = join(import.meta.dirname, "../..");
const CLI = join(ROOT, "cli/sonido.mjs");
const run = (cwd: string, ...args: string[]) => spawnSync(process.execPath, [CLI, ...args], { cwd, encoding: "utf8" });
const css = oklchToHexCss(oklchToHexCss(readFileSync(join(ROOT, "src/tokens/tokens.css"), "utf8")));

describe("tokens exportados", () => {
  const themes = parseThemes(css);

  it("lê os 8 temas, com as trocas de cada um sobre a base escura", () => {
    expect(Object.keys(themes)).toEqual([
      "dark",
      "light",
      "hueco-mundo",
      "canto",
      "canto-claro",
      "dracula",
      "glass",
      "aurora",
    ]);
    expect(themes.dark["color-accent"]).toBe("#ff6a8e");
    expect(themes.light["color-accent"]).toBe("#c2255c");
    expect(themes.light.radius).toBe(themes.dark.radius);
  });

  it("gera DTCG com tipos e conjuntos por tema (Tokens Studio)", () => {
    const d = buildDtcg(themes);
    expect(d.dark.color.accent).toEqual({ $type: "color", $value: "#ff6a8e" });
    expect(d.dark.space["4"]).toEqual({ $type: "dimension", $value: "16px" });
    expect(d.dark.dur.fast).toEqual({ $type: "duration", $value: "140ms" });
    expect(d.$metadata.tokenSetOrder).toHaveLength(8);
  });

  it("gera o @theme do Tailwind v4 apontando para as variáveis", () => {
    const tw = buildTailwind(themes.dark);
    expect(tw).toContain("@theme inline {");
    expect(tw).toContain("--color-sn-accent: var(--sn-color-accent);");
    expect(tw).toContain("--radius-sn: var(--sn-radius);");
    expect(tw).toContain("--font-sn-display: var(--sn-font-display);");
  });
});

describe("CLI sonido", () => {
  beforeAll(() => {
    // execSync usa o shell do host: `npm` e `npm.cmd` funcionam no Windows e no POSIX.
    if (!existsSync(join(ROOT, "dist/theme.js"))) execSync("npm run build", { cwd: ROOT, stdio: "ignore" });
  }, 120_000);

  it("lista os blocos e mostra a ajuda", () => {
    expect(run(ROOT, "list").stdout).toContain("checkout-pix");
    expect(run(ROOT, "--help").stdout).toContain("add <nome...>");
  });

  it("init cria o provider e add copia os blocos sem sobrescrever", () => {
    const dir = mkdtempSync(join(tmpdir(), "sonido-cli-"));
    expect(run(dir, "init", "--theme", "light", "--locale", "en-US").status).toBe(0);
    const setup = readFileSync(join(dir, "src/sonido.tsx"), "utf8");
    expect(setup).toContain('import "@juninmd/sonido/styles.css";');
    expect(setup).toContain('locale="en-US"');
    expect(setup).toContain('dataset.theme = "light"');

    expect(run(dir, "add", "login", "checkout-pix").status).toBe(0);
    for (const f of ["Login.tsx", "CheckoutPix.tsx", "icons.tsx", "blocks.css"])
      expect(existsSync(join(dir, "src/blocks", f))).toBe(true);

    writeFileSync(join(dir, "src/blocks/Login.tsx"), "// meu código");
    expect(run(dir, "add", "login").stdout).toContain("pulado");
    expect(readFileSync(join(dir, "src/blocks/Login.tsx"), "utf8")).toBe("// meu código");
    run(dir, "add", "login", "--force");
    expect(readFileSync(join(dir, "src/blocks/Login.tsx"), "utf8")).toContain("export function Login(");
  });

  it("create monta um app completo: casca, rotas, telas e dependências", () => {
    const dir = mkdtempSync(join(tmpdir(), "sonido-cli-"));
    const r = run(dir, "create", "Minha Loja", "--theme", "light");
    expect(r.status).toBe(0);
    const app = join(dir, "Minha Loja");
    for (const f of [
      ".gitignore",
      "index.html",
      "package.json",
      "tsconfig.json",
      "vite.config.ts",
      "AGENTS.md",
      "components.json",
      "src/main.tsx",
      "src/App.tsx",
      "src/router.tsx",
      "src/sonido.tsx",
      "src/blocks/AppShell.tsx",
      "src/blocks/Dashboard.tsx",
      "src/blocks/NotFound.tsx",
      "src/blocks/blocks.css",
    ])
      expect(existsSync(join(app, f)), f).toBe(true);
    const html = readFileSync(join(app, "index.html"), "utf8");
    expect(html).toContain('name="viewport" content="width=device-width, initial-scale=1');
    expect(html).toContain('data-theme="light"');
    expect(html).toContain("<title>Minha Loja</title>");
    const pkg = JSON.parse(readFileSync(join(app, "package.json"), "utf8"));
    expect(pkg.name).toBe("minha-loja");
    expect(pkg.dependencies["@juninmd/sonido"]).toMatch(/^\^\d/);
    expect(Object.keys(pkg.devDependencies)).toEqual(expect.arrayContaining(["vite", "typescript"]));
    expect(readFileSync(join(app, "src/App.tsx"), "utf8")).toContain('const BRAND = "Minha Loja"');
    // O app gerado passa no lint de UI, inclusive com os tokens copiados pelo init.
    expect(run(app, "lint", "src", "--strict").stdout).toContain("Nenhum problema de UI");
    // Pasta cheia não é sobrescrita sem --force.
    expect(run(dir, "create", "Minha Loja").status).toBe(1);
  });

  it('aceita valor com "=" em --chave=valor (separa só no primeiro "=")', () => {
    const dir = mkdtempSync(join(tmpdir(), "sonido-cli-"));
    const r = run(dir, "create", "loja", "--title=Loja = Sonido");
    expect(r.status).toBe(0);
    expect(readFileSync(join(dir, "loja/index.html"), "utf8")).toContain("<title>Loja = Sonido</title>");
  });

  it("init --theme auto segue o tema do sistema", () => {
    const dir = mkdtempSync(join(tmpdir(), "sonido-cli-"));
    run(dir, "init", "--theme", "auto");
    expect(readFileSync(join(dir, "src/sonido.tsx"), "utf8")).toContain("followSystemTheme();");
  });

  it("falha com mensagem útil para bloco inexistente", () => {
    const r = run(ROOT, "add", "nada");
    expect(r.status).toBe(1);
    expect(r.stderr).toContain(
      "Blocos: app-shell, dashboard, login, checkout-pix, settings, customers, pricing, not-found",
    );
  });

  it("theme gera CSS com contraste AA e tokens exporta os formatos", () => {
    const t = run(ROOT, "theme", "#0ea5e9", "--name", "oceano");
    expect(t.stdout).toContain(':root[data-theme="oceano"]');
    const ratios = [...t.stdout.matchAll(/(\d+\.\d):1/g)].map((m) => Number(m[1]));
    expect(ratios.length).toBe(3);
    for (const r of ratios) expect(r).toBeGreaterThanOrEqual(4.5);
    expect(JSON.parse(run(ROOT, "tokens").stdout).light.color.accent.$value).toBe("#c2255c");
    expect(run(ROOT, "tokens", "--format", "tailwind").stdout).toContain("@theme inline");
  });
});

describe("lint de UI", () => {
  const rules = (src: string) => lintSource(src, "x.tsx").map((f) => f.rule);

  it("exige type, alt e role só nos atributos reais, não em data-type, data-alt ou data-role", () => {
    expect(rules('const A = () => <button data-type="x">ok</button>;')).toContain("button-type");
    expect(rules('const A = () => <img data-alt="foto" src="a.png" />;')).toContain("img-alt");
    expect(rules('const A = () => <div data-role="x" onClick={() => 1}>c</div>;')).toContain("click-div");
    expect(rules('const A = () => <button type="button">ok</button>;')).not.toContain("button-type");
    expect(rules('const A = () => <img alt="" src="a.png" />;')).not.toContain("img-alt");
    expect(rules('const A = () => <div role="button" onClick={() => 1}>c</div>;')).not.toContain("click-div");
  });
});
