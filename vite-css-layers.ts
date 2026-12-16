import { existsSync, readFileSync, writeFileSync } from "node:fs";
import type { Plugin } from "vite";

/** Ordem das camadas de CSS do Sonido. Declare antes de qualquer CSS do pacote. */
export const LAYER_ORDER = "@layer sonido.tokens,sonido.base,sonido.components,sonido.motion;";

/**
 * Embrulha o CSS do código-fonte nas camadas do Sonido (tokens, base, componentes, movimento).
 * Usado pelo build do pacote (vite.config.ts) e pelo site (site/astro.config.mjs).
 * Com `prependTo`, garante a declaração da ordem no início do CSS final do pacote.
 */
export function sonidoCssLayers({ prependTo }: { prependTo?: string } = {}): Plugin {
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
      if (!prependTo || !existsSync(prependTo)) return;
      const css = readFileSync(prependTo, "utf8");
      if (!css.startsWith(LAYER_ORDER)) writeFileSync(prependTo, `${LAYER_ORDER}${css}`);
    },
  };
}
