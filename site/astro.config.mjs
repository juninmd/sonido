import { existsSync, readdirSync } from "node:fs";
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
    plugins: [sonidoCssLayers()],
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
