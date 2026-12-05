<div align="center">

<a href="https://juninmd.github.io/sonido/">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/assets/banner-light.png" />
    <img src=".github/assets/banner-dark.png" alt="Sonido: React design system in dark and light modes showing dashboard metrics, animated weather sky, and route map" width="880" />
  </picture>
</a>

# Sonido

**React design system with 8 distinct visual identities, per-theme buttons, and ready-made blocks.**<br />
271 registry components (164 folders, 100% documented) · 121 tokens × 8 themes · 0 WCAG 2.2 AA violations (1440 checks) · 47.6 kB full CSS / 7.1 kB CSS + 4.7 kB JS for `Button` alone (gzip).

[![npm](https://img.shields.io/npm/v/@juninmd/sonido?style=flat-square&color=ff3d6e&label=npm)](https://www.npmjs.com/package/@juninmd/sonido)
[![CI](https://img.shields.io/github/actions/workflow/status/juninmd/sonido/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/juninmd/sonido/actions/workflows/ci.yml)
[![Docs](https://img.shields.io/github/actions/workflow/status/juninmd/sonido/docs.yml?branch=main&style=flat-square&label=docs&color=3fe3d3)](https://juninmd.github.io/sonido/)
[![WCAG 2.2 AA](https://img.shields.io/badge/WCAG%202.2-AA-2fbf71?style=flat-square)](docs/a11y.md)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MIT](https://img.shields.io/badge/license-MIT-f5b73d?style=flat-square)](LICENSE)

<br />

<sub><a href="README.md">Português</a> · **English** · <a href="https://juninmd.github.io/sonido/">Live Storybook</a> · <a href="docs/componentes.md">Components</a> · <a href="docs/guia/temas.md">Themes</a></sub>

</div>

> **Accessible React UI with per-theme personality and zero runtime dependencies beyond React.**
> Scaffold a responsive app with `npx @juninmd/sonido create` or import per-component CSS inside `@layer sonido.*`.

## Why Sonido

Scope stays focused: **lean React UI backed by real CSS tokens**. No runtime CSS-in-JS overhead and no mandatory utility-class framework.

- 🎨 **8 themes with distinct identities.** `dark`, `light`, `hueco-mundo`, `canto`, `canto-claro`, `dracula`, `glass`, and `aurora` each define their own surface textures, radii, blur (`--sn-blur`), and button palettes (`--sn-color-btn-*`).
- 🧱 **9 ready-made blocks + 176 shadcn-compatible items.** `sonido create` and `sonido add` copy responsive screens (`Dashboard`, `Customers`, `CheckoutPix`, `Pricing`, `Settings`, `Login`, `AppShell`, `DataTableRecipe`, `NotFound`) and `data-slot` primitives straight into your app.
- ♿ **WCAG 2.2 AA audited by default.** 1440 `axe-core` checks across all 8 themes with zero violations ([report](docs/a11y.md)), RTL logical CSS properties, 44 px touch targets, and `@media (forced-colors: active)` support.
- 📐 **Adaptive density & Tailwind v4.** Switch `data-density="compact|comfortable|spacious"` at runtime, import `@juninmd/sonido/tailwind.css` (`@layer`, `@theme inline`, `@custom-variant`, `@utility`), and rely on reduced-motion-safe `@starting-style` transitions.
- 🤖 **Built for AI coding agents.** MCP server (`sonido-mcp` with `get_tailwind_setup`, `prompts`, and bilingual PT/EN search), decision-guide `llms.txt`, `176`-item shadcn registry, and `sonido lint`.

## Tour

<table>
<tr>
<td width="50%"><img src=".github/assets/themes.png" alt="All 8 Sonido themes side by side showing cards, badges, and per-theme button colors" /><br/><b>8 theme identities</b> &ndash; theme-specific button palettes, card surfaces, and radii via <code>data-theme</code>.</td>
<td width="50%"><img src=".github/assets/gallery.png" alt="Real Sonido components: RouteMap with WCAG 1.4.1 cues, Sunburst, PixCard, TimerCard, Treemap, and Badge" /><br/><b>Component gallery</b> &ndash; SVG charts, Brazilian widgets (Pix BR Code), and live data displays.</td>
</tr>
<tr>
<td colspan="2"><img src=".github/assets/blocks.png" alt="Four ready-made Sonido blocks: Dashboard in dark theme, Pricing in light, Login in Aurora, and Checkout with Pix" /><br/><b>Ready-made blocks</b> &ndash; responsive full-screen flows tested from 320 px to 1280 px and copied on demand via CLI.</td>
</tr>
</table>

<sub>Screenshots captured directly from Storybook stories and `dist/sonido.css` using `npm run screenshots`.</sub>

## Quick Start

**New app** with routing, locale provider, and responsive blocks:

```bash
npx @juninmd/sonido create my-app --title "My Store"
cd my-app && npm install && npm run dev
```

**Existing React 18 or 19 project**:

```bash
npm install @juninmd/sonido
```

Import only the CSS you need instead of the full bundle (`@juninmd/sonido/styles.css`):

```tsx
import "@juninmd/sonido/css/base.css";
import "@juninmd/sonido/css/Button.css";
```

> [!TIP]
> Every [Storybook](https://juninmd.github.io/sonido/) page embeds a live code editor with a **Copy code** button, and Vitest mounts those exact doc examples in CI.

## Usage

```tsx
import { Button, Card, CardTitle, ProgressBar, burst } from "@juninmd/sonido";
import "@juninmd/sonido/styles.css";

export function LessonCard() {
  return (
    <Card>
      <CardTitle>Lesson 12</CardTitle>
      <ProgressBar value={0.6} label="Daily goal" />
      <Button press onClick={(e) => burst(e.currentTarget)}>
        Complete lesson
      </Button>
    </Card>
  );
}
```

Switch themes at runtime or generate an AA-compliant brand theme from one color:

```ts
import { createTheme, themeToCss } from "@juninmd/sonido/theme";

document.documentElement.dataset.theme = "aurora";
document.documentElement.dataset.density = "compact"; // "compact" | "comfortable" | "spacious"
const css = themeToCss(createTheme({ accent: "#0ea5e9", mode: "light" }), ':root[data-theme="brand"]');
```

Add ready-made blocks or connect your AI agent over MCP:

```bash
npx @juninmd/sonido add dashboard checkout-pix
claude mcp add sonido -- npx -y -p @juninmd/sonido sonido-mcp
```

## How it works

```mermaid
flowchart LR
  Tokens["src/tokens/tokens.css"] --> CSS["scripts/build-css.mjs"]
  Comps["src/components/"] --> CSS
  CSS --> Layers["dist/sonido.css & dist/css/*.css (@layer)"]
  Comps --> Reg["scripts/build-registry.mjs"]
  Blocks["blocks/"] --> CLI["cli/sonido.mjs"]
  Reg --> CLI
  Reg --> MCP["mcp/server.mjs"]
```

- **Explicit CSS Cascade Layers:** `scripts/build-css.mjs` and the `vite.config.ts` build hook prepend `@layer sonido.tokens,sonido.base,sonido.components,sonido.motion;` after minification so consumer overrides stay predictable.
- **Per-theme button and surface tokens:** primary and secondary buttons consume `--sn-color-btn-{primary,secondary,danger}-*` tokens across all 8 themes instead of hardcoded hex or fixed gradients.
- **Adaptive density, `data-slot`, and high contrast:** controls and tables respond to `data-density` (`--sn-cell-py`, `--sn-cell-px`, `--sn-control-h`), expose semantic `data-slot` attributes, use reduced-motion-safe `@starting-style`, and honor `@media (forced-colors: active)`.
- **Per-component CSS graph:** importing `./css/<Name>.css` bundles shared base tokens once alongside only the CSS dependencies that component actually renders.
- **Single registry source of truth:** `cli/sonido.mjs` and `mcp/server.mjs` both read `dist/registry.json`, extracted directly from TypeScript props and live stories.

## Develop

Requires Node 20+ (CI runs on Node 22).

```sh
npm ci                 # install dependencies and Husky git hooks
npm run dev            # local Storybook on http://localhost:6006
npm run check          # Biome lint, tsc --noEmit, DS audit, and Vitest suite
npm run build          # Vite ESM, TS declarations, DTCG/Tailwind tokens, @layer CSS, and registry
npm run size           # verify all 5 gzip bundle budgets in dist/
npm run build:docs     # build static Storybook into storybook-static/
npm run screenshots    # regenerate the 5 .github/assets/ PNGs from Storybook
```

## Contributing

Commits follow **Conventional Commits** (`fix:` releases a patch, `feat:` a minor, and `feat!:` a major via `semantic-release`). See [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md) before opening a pull request.

## Documentation

| Document                                                | What's in it                                                                             |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| 🚀 [Getting started](docs/guia/comecar.md)              | Setup for Vite, Next.js (`"use client"`), fonts, and base styles                         |
| 🧩 [Component catalog](docs/componentes.md)             | Full catalog with links to each component's live editor                                  |
| 🎨 [Themes & tokens](docs/guia/temas.md)                | All 8 themes, `createTheme`, W3C DTCG export, and `--sn-*` tokens                        |
| 💨 [Tailwind CSS v4](docs/guia/tailwind.md)             | Explicit `@layer` order, `@theme inline`, `@custom-variant`, and `@utility` helpers      |
| 🧱 [Ready-made blocks & CLI](docs/guia/cli-e-blocos.md) | `create`, `add`, `theme`, `tokens`, `lint`, and all 9 blocks                             |
| 🤖 [Sonido for AI](docs/guia/ia.md)                     | `sonido-mcp`, `llms.txt`, shadcn registry, and `review_ui`                               |
| 🌎 [i18n, RTL & Brazil](docs/guia/i18n.md)              | `SonidoProvider` (pt/en/es), RTL logical properties, CPF, CNPJ, and Pix                  |
| 🧪 [Quality & accessibility](docs/guia/qualidade.md)    | Axe checks across 8 themes ([report](docs/a11y.md)), visual regression, and size budgets |

## Known limitations

- **React 18+ only:** `package.json` requires `react >= 18` and `react-dom >= 18` as `peerDependencies`; there are no Vue, Svelte, or native Web Component adapters.
- **Static CSS token architecture:** runtime customization works through `--sn-*` CSS variables or `createTheme` + `themeToCss`, not a dynamic CSS-in-JS runtime.
- **Visual baselines tied to Linux CI:** reference snapshots in `visual/__screenshots__/` are regenerated on the official Playwright Linux container via `[visual:update]` to avoid cross-OS font rasterization drift.

## Inspirations

Ecosystem survey conducted in **December 2026**:

| Project                                                               | What we learned                                                                                                          |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| [shadcn/ui](https://ui.shadcn.com/) & [Base UI](https://base-ui.com/) | Copying source blocks directly into the user's repo (`sonido add`), full ownership, and a machine-readable registry JSON |
| [Radix Themes](https://www.radix-ui.com/themes)                       | Semantic tone scales with reliable contrast pairing across dark and light surfaces                                       |
| [Mantine](https://mantine.dev/)                                       | Ergonomic form controls, masked inputs, date handling, and consistent state props                                        |
| [Chakra UI v3](https://chakra-ui.com/)                                | Composable token recipes for density, uniform gaps, and keyboard focus rings                                             |
| [React Aria](https://react-spectrum.adobe.com/react-aria/)            | Strict keyboard navigation, ARIA roles, and 44 px touch-target ergonomics (`--sn-control-h` / `--sn-hit`)                |
| [Vercel Geist](https://vercel.com/geist)                              | High-clarity typographic hierarchy, tabular numerals on metrics, and hairline surface framing                            |

## License

[MIT](LICENSE) © juninmd

<div align="center"><sub>Built for accessible React UIs, genuine per-theme visual systems, and Brazilian + global product flows.</sub></div>
