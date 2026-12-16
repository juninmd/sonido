#!/usr/bin/env node
// Gera, a partir dos exemplos do registry (dist/registry.json), um módulo React e uma página do site por
// componente: o exemplo sai pronto no HTML do build e só ele é hidratado. As rotas entram pelo astro.config.
// Saída: site/src/generated/{demos,pages}/<Nome> (ignorado pelo git; rode depois de `npm run registry`).
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const REGISTRY = join(ROOT, "dist/registry.json");
const GEN = join(ROOT, "site/src/generated");
const OUT = join(GEN, "demos");
const PAGES = join(GEN, "pages");

if (!existsSync(REGISTRY)) {
  console.error("site-demos: falta dist/registry.json. Rode `npm run registry` antes.");
  process.exit(1);
}

const registry = JSON.parse(readFileSync(REGISTRY, "utf8"));
const ICON = /\/\/ Ícone de exemplo[^\n]*\nconst Icon = \(\{ name \}\) => <span aria-hidden>★<\/span>;\n/;

rmSync(GEN, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
mkdirSync(PAGES, { recursive: true });

// Onde mora cada export (componente ou utilitário): o demo importa direto do arquivo, então cada página
// carrega só o JS e o CSS do que mostra, sem depender do tree-shaking do índice.
const SOURCE = new Map([...registry.components, ...registry.utilities].map((x) => [x.name, x.source]));
const PKG = /^import \{([^}]+)\} from "@juninmd\/sonido";\n/m;

function splitImports(code) {
  const m = code.match(PKG);
  if (!m) return code;
  const names = m[1]
    .split(",")
    .map((n) => n.trim().replace(/^type\s+/, ""))
    .filter(Boolean);
  const byFile = new Map();
  const rest = [];
  for (const n of names) {
    const src = SOURCE.get(n);
    if (!src) rest.push(n);
    else byFile.set(src, [...(byFile.get(src) ?? []), n]);
  }
  const lines = [...byFile].map(
    ([src, ns]) => `import { ${ns.join(", ")} } from "../../../../${src.replace(/\.tsx?$/, "")}";`,
  );
  if (rest.length) lines.push(`import { ${rest.join(", ")} } from "@juninmd/sonido";`);
  return code.replace(PKG, `${lines.join("\n")}\n`);
}

let count = 0;
for (const c of registry.components) {
  if (!c.example) continue;
  const code = splitImports(c.example)
    .replace('import "@juninmd/sonido/styles.css";\n', "")
    .replace(ICON, 'import { Icon } from "../../../../.storybook/doc-icon";\n');
  writeFileSync(
    join(OUT, `${c.name}.jsx`),
    `// Gerado por scripts/site-demos.mjs a partir de ${c.source}. Não edite.\n${code}`,
  );
  // Uma página por componente, com import estático do exemplo: o Astro leva para a página só o CSS e o JS dele.
  writeFileSync(
    join(PAGES, `${c.name}.astro`),
    `---
// Gerado por scripts/site-demos.mjs. Não edite: o conteúdo vem de site/src/layouts/ComponentPage.astro.
import ComponentPage from "../../layouts/ComponentPage.astro";
import Demo from "../demos/${c.name}.jsx";
---

<ComponentPage name="${c.name}"><Demo slot="demo" client:visible /></ComponentPage>
`,
  );
  count++;
}
console.log(`site-demos: ${count} exemplos e páginas em site/src/generated/`);
