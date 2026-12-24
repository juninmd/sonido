#!/usr/bin/env node
// Relatório de acessibilidade publicado: axe-core (WCAG 2.2 A/AA) em toda história *--exemplo e todo bloco × 10 temas.
// Gera docs/a11y.md (no repositório) e public/a11y.json (na documentação). Sai com erro se houver violação.
// Pré-requisito: npm run build:docs
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const PORT = 6111;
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
const only = process.argv
  .find((a) => a.startsWith("--only="))
  ?.slice(7)
  .split(",");

const srv = spawn(process.execPath, [
  join(ROOT, "scripts/serve-static.mjs"),
  join(ROOT, "storybook-static"),
  String(PORT),
]);
await new Promise((r) => srv.stdout.once("data", r));

const index = JSON.parse(readFileSync(join(ROOT, "storybook-static/index.json"), "utf8"));
const stories = Object.values(index.entries)
  .filter((e) => e.type === "story" && (e.id.endsWith("--exemplo") || e.id.startsWith("blocos-")))
  .filter((e) => !only || only.some((o) => e.id.startsWith(o)));
const axe = readFileSync(join(ROOT, "node_modules/axe-core/axe.min.js"), "utf8");

const browser = await chromium.launch();
const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1100, height: 800 } });
const results = [];
for (const s of stories) {
  const row = { id: s.id, title: s.id.startsWith("blocos-") ? `Bloco: ${s.name}` : s.title, themes: {} };
  for (const theme of THEMES) {
    // Uma história que navega ou fecha a página não pode derrubar o relatório: tenta de novo e, se falhar, registra.
    let v;
    for (let attempt = 0; attempt < 3 && !v; attempt++) {
      const page = await ctx.newPage();
      try {
        await page.goto(`http://localhost:${PORT}/iframe.html?id=${s.id}&globals=theme:${theme}&viewMode=story`);
        await page.waitForSelector("#storybook-root > *", { timeout: 15000 }).catch(() => {});
        await page.waitForTimeout(150);
        await page.addScriptTag({ content: axe });
        v = await page.evaluate(async () => {
          const r = await window.axe.run("#storybook-root", {
            runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
          });
          return r.violations.map((x) => ({ id: x.id, impact: x.impact, nodes: x.nodes.length, help: x.help }));
        });
      } catch (e) {
        if (attempt === 2)
          v = [
            {
              id: `erro-de-execucao: ${String(e.message).split("\n")[0].slice(0, 60)}`,
              impact: "erro",
              nodes: 0,
              help: "",
            },
          ];
      } finally {
        await page.close().catch(() => {});
      }
    }
    row.themes[theme] = v;
  }
  results.push(row);
  const bad = Object.entries(row.themes).filter(([, v]) => v.length);
  process.stdout.write(
    bad.length
      ? `✗ ${s.title}: ${bad.map(([t, v]) => `${t}(${v.map((x) => x.id).join(",")})`).join(" ")}\n`
      : `✓ ${s.title}\n`,
  );
}
await browser.close();
srv.kill();

const total = results.length * THEMES.length;
const failing = results.filter((r) => Object.values(r.themes).some((v) => v.length));
const date = new Date().toISOString().slice(0, 10);
const md = [
  "# Relatório de acessibilidade",
  "",
  `Gerado em ${date} por \`npm run a11y:report\`: axe-core ${JSON.parse(readFileSync(join(ROOT, "node_modules/axe-core/package.json"), "utf8")).version}, tags wcag2a, wcag2aa, wcag21a, wcag21aa e wcag22aa (as mesmas da skill sonido-a11y), com movimento reduzido.`,
  "",
  `**${results.length} componentes e blocos × ${THEMES.length} temas = ${total} verificações. ${failing.length ? `${failing.length} componente(s) com violação.` : "Zero violações."}**`,
  "",
  `| Componente ou bloco | ${THEMES.join(" | ")} |`,
  `| --- | ${THEMES.map(() => ":-:").join(" | ")} |`,
  ...results.map(
    (r) =>
      `| ${r.title} | ${THEMES.map((t) => (r.themes[t].length ? `✗ ${r.themes[t].map((x) => x.id).join(", ")}` : "✓")).join(" | ")} |`,
  ),
  "",
].join("\n");
mkdirSync(join(ROOT, "docs"), { recursive: true });
writeFileSync(join(ROOT, "docs/a11y.md"), md);
mkdirSync(join(ROOT, "public"), { recursive: true });
writeFileSync(join(ROOT, "public/a11y.json"), JSON.stringify({ date, themes: THEMES, results }, null, 2));
console.log(`\n${total} verificações, ${failing.length} componente(s) com violação.`);
process.exit(failing.length && !only ? 1 : 0);
