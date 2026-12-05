# Build e pacote

Volta: [índice](README.md) · [visão geral](../SYSTEM_DESIGN.md)

`npm run build` encadeia, nesta ordem:

```mermaid
flowchart LR
  A[vite build: index, tokens, theme] --> B[tsc -p tsconfig.build.json: .d.ts]
  B --> C[copy-tokens: dist/tokens.css]
  C --> D[build-tokens: DTCG + tailwind.css]
  D --> E[build-css: dist/css/Nome.css]
  E --> F[build-registry: dist/registry.json]
```

## CSS em camadas

O plugin `sonidoCssLayers` (em `vite.config.ts`) embrulha cada CSS em `@layer` e prefixa `dist/sonido.css` com `@layer sonido.tokens, sonido.base, sonido.components, sonido.motion;`. Assim o CSS do app e o Tailwind podem vencer sem `!important`.

| Fonte                     | Camada              |
| ------------------------- | ------------------- |
| `src/tokens/tokens.css`   | `sonido.tokens`     |
| `src/base.css`            | `sonido.base`       |
| `src/components/**/*.css` | `sonido.components` |
| `src/motion.css`          | `sonido.motion`     |

## Saídas do pacote (`exports`)

`.` (ESM com banner `"use client"` para RSC), `./styles.css`, `./tokens.css`, `./css/*` (CSS por componente com dependências, para importar só o que usa), `./tokens`, `./theme` (`createTheme`), `./registry.json`, `./tokens.json`, `./tokens.dtcg.json`, `./tailwind.css`. `react` e `react-dom` são peer deps. `npm run size` impõe orçamento de gzip (`scripts/size.mjs`).

## Tailwind v4

Sem Tailwind funciona direto. Com Tailwind, declare primeiro a ordem de camadas e depois importe: `@layer theme, base, sonido.tokens, sonido.base, sonido.components, sonido.motion, components, utilities;` seguido de `@import "tailwindcss"; @import "@juninmd/sonido/styles.css"; @import "@juninmd/sonido/tailwind.css";`. Não importe `styles.css` também no JS. Guia: [tailwind.md](../guia/tailwind.md).

## Desenvolvimento local

Os blocos usam o alias `@juninmd/sonido` → `src/index.ts` (Vite e tsconfig). `public/` é gerado (ignorado pelo git) e servido pelo Storybook (`staticDirs`).
