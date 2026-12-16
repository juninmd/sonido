#!/usr/bin/env node
// Monta o site publicado no GitHub Pages: o site (Astro, em site/) na raiz e o Storybook em /storybook/.
// Rode depois de `npm run build:docs` (que gera o storybook-static e o catálogo).
// Saída: site/dist, pronta para o upload do Pages.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const run = (cmd, args) => execFileSync(cmd, args, { cwd: ROOT, stdio: "inherit" });

if (!existsSync(join(ROOT, "dist/registry.json"))) run("node", ["scripts/build-registry.mjs"]);
run("node", ["scripts/site-demos.mjs"]);
run("npx", ["tsc", "-p", "site/tsconfig.json", "--noEmit"]);
run("npx", ["astro", "build", "--root", "site"]);

const storybook = join(ROOT, "storybook-static");
if (existsSync(storybook)) {
  cpSync(storybook, join(ROOT, "site/dist/storybook"), { recursive: true });
  console.log("build-site: Storybook copiado para site/dist/storybook/");
} else {
  console.warn("build-site: sem storybook-static (rode `npm run build:docs`); o link /storybook/ vai dar 404.");
}
