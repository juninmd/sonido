/// <reference types="vitest/config" />

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

function sonidoCssLayers(): Plugin {
  const LAYER_ORDER = "@layer sonido.tokens,sonido.base,sonido.components,sonido.motion;";
  const layerFor = (id: string) => {
    const clean = id.split("?")[0]?.replace(/\\/g, "/") ?? "";
    if (clean.endsWith("/src/tokens/tokens.css")) return "sonido.tokens";
    if (clean.endsWith("/src/base.css")) return "sonido.base";
    if (clean.endsWith("/src/motion.css")) return "sonido.motion";
    if (clean.includes("/src/components/") && clean.endsWith(".css")) return "sonido.components";
    return null;
  };
  return {
    name: "sonido-css-layers",
    apply: "build",
    transform(code, id) {
      const layer = layerFor(id);
      if (!layer) return null;
      return { code: `@layer ${layer} {\n${code}\n}`, map: null };
    },
    closeBundle() {
      const cssPath = fileURLToPath(new URL("./dist/sonido.css", import.meta.url));
      if (!existsSync(cssPath)) return;
      const css = readFileSync(cssPath, "utf8");
      if (!css.startsWith(LAYER_ORDER)) writeFileSync(cssPath, `${LAYER_ORDER}${css}`);
    },
  };
}

export default defineConfig({
  plugins: [react(), sonidoCssLayers()],
  // Os blocos importam "@juninmd/sonido" como no app de quem copia; aqui aponta para o código-fonte.
  resolve: {
    alias: [{ find: /^@juninmd\/sonido$/, replacement: fileURLToPath(new URL("./src/index.ts", import.meta.url)) }],
  },
  // public/ é da documentação (llms.txt, registry); não vai para o pacote.
  publicDir: false,
  build: {
    lib: {
      entry: { index: "src/index.ts", tokens: "src/tokens/index.ts", theme: "src/utils/theme.ts" },
      formats: ["es"],
      cssFileName: "sonido",
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime", "react-dom/client"],
      // Componentes usam hooks e eventos: no App Router do Next (RSC) o pacote é cliente.
      output: { banner: (chunk) => (chunk.name === "index" ? '"use client";' : "") },
    },
    sourcemap: true,
    emptyOutDir: true,
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    // Only raw CSS imports (token/contrast tests) are processed; styles stay off.
    css: { include: [/\.css\?raw$/] },
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
