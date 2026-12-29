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

  it("lê os 10 temas, com as trocas de cada um sobre a base escura", () => {
    expect(Object.keys(themes)).toEqual([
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
    ]);
    expect(themes.dark["color-accent"]).toBe("#f3f4f6");
    expect(themes.light["color-accent"]).toBe("#111318");
    expect(themes.light.radius).toBe(themes.dark.radius);
  });

  it("gera DTCG com tipos e conjuntos por tema (Tokens Studio)", () => {
    const d = buildDtcg(themes);
    expect(d.dark.color.accent).toEqual({ $type: "color", $value: "#f3f4f6" });
    expect(d.dark.space["4"]).toEqual({ $type: "dimension", $value: "16px" });
    expect(d.dark.dur.fast).toEqual({ $type: "duration", $value: "140ms" });
    expect(d.$metadata.tokenSetOrder).toHaveLength(10);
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
    expect(Object.keys(pkg.devDependencies)).toEqual(expect.arrayContaining(["vite", "typescript", "@types/node"]));
    const tsconfig = JSON.parse(readFileSync(join(app, "tsconfig.json"), "utf8"));
    expect(tsconfig.compilerOptions.paths).toEqual({ "@/*": ["./src/*"], "~/*": ["./src/*"] });
    expect(tsconfig.compilerOptions.types).toEqual(expect.arrayContaining(["vite/client", "node"]));
    const viteConfig = readFileSync(join(app, "vite.config.ts"), "utf8");
    expect(viteConfig).toContain("find: /^[@~]\\//");
    expect(viteConfig).toContain('new URL("./src", import.meta.url)');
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

  it("rejeita --theme/--locale com injeção em init e create, sem criar arquivos", () => {
    const dir = mkdtempSync(join(tmpdir(), "sonido-cli-"));
    for (const payload of ['x"; export const pwned=1; //', 'x" onload="alert(1)', "dark theme", "-dark"]) {
      const r = run(dir, "init", "--theme", payload);
      expect(r.status, payload).toBe(1);
      expect(r.stderr).toContain("--theme");
      expect(r.stderr).toContain("dark, light, hueco-mundo");
      expect(existsSync(join(dir, "src/sonido.tsx"))).toBe(false);
    }
    for (const payload of ['en" onload="alert(1)', "</html><script>alert(1)</script>", "xx-YY", "en_US"]) {
      const r = run(dir, "init", "--locale", payload);
      expect(r.status, payload).toBe(1);
      expect(r.stderr).toContain("--locale");
      expect(r.stderr).toContain("pt-BR, en-US ou es");
      expect(existsSync(join(dir, "src/sonido.tsx"))).toBe(false);
    }
    // create valida antes de copiar o modelo: payload não vira arquivo.
    const badTheme = run(dir, "create", "app-mau", "--theme", 'x"; export const pwned=1; //');
    expect(badTheme.status).toBe(1);
    expect(existsSync(join(dir, "app-mau/index.html"))).toBe(false);
    expect(existsSync(join(dir, "app-mau/src/App.tsx"))).toBe(false);
    const badLocale = run(dir, "create", "app-mau2", "--locale", 'x" onload="alert(1)');
    expect(badLocale.status).toBe(1);
    expect(existsSync(join(dir, "app-mau2/index.html"))).toBe(false);
    // Slug personalizado e locale regional de base suportada continuam valendo.
    expect(run(dir, "init", "--theme", "minha-marca", "--locale", "es-AR").status).toBe(0);
    const setup = readFileSync(join(dir, "src/sonido.tsx"), "utf8");
    expect(setup).toContain('dataset.theme = "minha-marca"');
    expect(setup).toContain('locale="es-AR"');
  });

  it("escapa --title com aspas, quebra de linha e tags nos destinos gerados", () => {
    const dir = mkdtempSync(join(tmpdir(), "sonido-cli-"));
    const title = 'Loja"\n</title><script>alert(1)</script>';
    expect(run(dir, "create", "loja-titulo", "--title", title).status).toBe(0);
    const app = join(dir, "loja-titulo");
    const brand = readFileSync(join(app, "src/App.tsx"), "utf8")
      .split("\n")
      .find((l) => l.includes("const BRAND ="));
    // String JS numa linha só, com a aspa escapada: o payload fica como texto, não como código.
    expect(brand).toContain('const BRAND = "Loja\\" </title><script>alert(1)</script>";');
    const html = readFileSync(join(app, "index.html"), "utf8");
    expect(html).toContain('<title>Loja" &lt;/title&gt;&lt;script&gt;alert(1)&lt;/script&gt;</title>');
    expect(html).not.toContain("</title><script>alert(1)</script>");
  });

  it("theme rejeita --name com injeção no CSS gerado", () => {
    for (const payload of ['x"]{pwned:1}/*', "minha marca", '"><svg onload="alert(1)">', "-oceano"]) {
      const r = run(ROOT, "theme", "#0ea5e9", "--name", payload);
      expect(r.status, payload).toBe(1);
      expect(r.stderr).toContain("--name");
      expect(r.stderr).toContain("minha-marca");
      expect(r.stdout).not.toContain(payload);
    }
  });

  it("opção errada ou sem valor para com erro em vez de cair no padrão calada", () => {
    for (const [args, msg] of [
      [["theme", "#0ea5e9", "--nme", "x"], '"--nme" não existe'],
      [["theme", "#0ea5e9", "--name"], "--name precisa de um valor"],
      [["theme", "#0ea5e9", "--name", "--mode=light"], "--name precisa de um valor"],
      [["theme", "#0ea5e9", "--mode", "claro"], '--mode "claro" inválido'],
    ] as const) {
      const r = run(ROOT, ...args);
      expect(r.status, args.join(" ")).toBe(1);
      expect(r.stderr).toContain(msg);
      expect(r.stdout).toBe("");
    }
  });

  it("aceita hex curto e responde a --version", () => {
    expect(run(ROOT, "theme", "#0af").stdout).toContain('data-theme="minha-marca"');
    expect(run(ROOT, "--version").stdout).toMatch(/^\d+\.\d+\.\d+/);
    expect(run(ROOT, "-v").stdout).toBe(run(ROOT, "version").stdout);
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
    expect(JSON.parse(run(ROOT, "tokens").stdout).light.color.accent.$value).toBe("#111318");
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
