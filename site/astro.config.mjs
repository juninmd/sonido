import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { sonidoCssLayers } from "../vite-css-layers.ts";

const src = (p) => fileURLToPath(new URL(p, import.meta.url));
const slug = (s) =>
  s
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();

/** Uma rota /componentes/<nome>/ por página gerada em src/generated/pages (scripts/site-demos.mjs). */
const componentPages = {
  name: "sonido-component-pages",
  hooks: {
    "astro:config:setup": ({ injectRoute, logger }) => {
      const dir = src("./src/generated/pages");
      if (!existsSync(dir)) return logger.warn("sem src/generated/pages: rode `node scripts/site-demos.mjs`.");
      for (const file of readdirSync(dir).filter((f) => f.endsWith(".astro"))) {
        injectRoute({ pattern: `/componentes/${slug(file.slice(0, -6))}`, entrypoint: `${dir}/${file}` });
      }
    },
  },
};

/**
 * Os blocos importam do pacote pelo índice; no site isso puxaria o CSS dos 250 componentes em cada página de bloco
 * (e em cada iframe da galeria). Reescreve os imports dos blocos para o módulo de origem, como `scripts/site-demos.mjs`
 * já faz com os exemplos. Imports só de tipo continuam pelo índice e somem no build.
 */
const blockImports = () => {
  let sources = new Map();
  try {
    const registry = JSON.parse(readFileSync(src("../dist/registry.json"), "utf8"));
    sources = new Map([...registry.components, ...registry.utilities].map((x) => [x.name, x.source]));
  } catch {
    // Sem registry ainda: cai no alias padrão.
  }
  const parse = (inner) =>
    inner
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((raw) => {
        const typeOnly = raw.startsWith("type ");
        const [imported, local] = raw.replace(/^type\s+/, "").split(/\s+as\s+/);
        return { typeOnly, imported: imported.trim(), local: (local ?? imported).trim() };
      });
  const spec = (i) => (i.imported === i.local ? i.imported : `${i.imported} as ${i.local}`);
  const pathFor = (id, source) =>
    relative(dirname(id), src(`../${source}`))
      .split(sep)
      .join("/")
      .replace(/\.(tsx?|jsx?)$/, "");
  const rewrite = (clause, id) => {
    const items = parse(clause.replace(/^\{|\}$/g, ""));
    const groups = new Map();
    const types = [];
    for (const i of items) {
      const source = !i.typeOnly && sources.get(i.imported);
      if (!source) {
        types.push(spec(i));
        continue;
      }
      const p = pathFor(id, source);
      const target = p.startsWith(".") ? p : `./${p}`;
      groups.set(target, [...(groups.get(target) ?? []), spec(i)]);
    }
    return { groups, types };
  };
  return {
    name: "sonido-block-imports",
    enforce: "pre",
    transform(code, id) {
      if (!id.includes(`${sep}blocks${sep}`) || !/\.tsx?$/.test(id) || !code.includes("@juninmd/sonido")) return;
      let out = code.replace(/import\s+\{([^}]+)\}\s+from\s+"@juninmd\/sonido";?/g, (_, clause) => {
        const { groups, types } = rewrite(clause, id);
        const lines = [...groups].map(([p, names]) => `import { ${names.join(", ")} } from "${p}";`);
        if (types.length) lines.push(`import type { ${types.join(", ")} } from "@juninmd/sonido";`);
        return lines.join("\n");
      });
      out = out.replace(/export\s+\{([^}]+)\}\s+from\s+"@juninmd\/sonido";?/g, (_, clause) => {
        const { groups, types } = rewrite(clause, id);
        const lines = [...groups].map(([p, names]) => `export { ${names.join(", ")} } from "${p}";`);
        if (types.length) lines.push(`export type { ${types.join(", ")} } from "@juninmd/sonido";`);
        return lines.join("\n");
      });
      return out === code ? undefined : { code: out, map: null };
    },
  };
};

// Site do Sonido (GitHub Pages): páginas estáticas em Astro, componentes do próprio Sonido renderizados no
// build e hidratados só onde há interação. O Storybook continua como playground, publicado em /storybook/.
export default defineConfig({
  site: "https://juninmd.github.io",
  base: "/sonido",
  trailingSlash: "always",
  // llms.txt, registry.json e r/*.json gerados por scripts/build-registry.mjs, na raiz do site.
  publicDir: src("../public"),
  outDir: src("./dist"),
  integrations: [react(), sitemap(), componentPages],
  // CSS sempre em arquivo: as 270+ páginas e os iframes dos blocos dividem o mesmo cache em vez de repetir estilos inline.
  build: { inlineStylesheets: "never" },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  vite: {
    plugins: [blockImports(), sonidoCssLayers()],
    resolve: {
      alias: [
        // Exemplos e blocos importam o pacote como quem usa; aqui aponta para o código-fonte.
        { find: /^@juninmd\/sonido$/, replacement: src("../src/index.ts") },
        // O site importa componente por componente: cada página leva só o CSS e o JS do que usa.
        { find: /^@sonido\/(.*)$/, replacement: src("../src/components/$1") },
      ],
    },
  },
});
