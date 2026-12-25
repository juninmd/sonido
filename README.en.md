<div align="center">

<a href="https://juninmd.github.io/sonido/">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/assets/banner-light.png" />
    <img src=".github/assets/banner-dark.png" alt="Sonido: React design system in dark and light modes showing dashboard metrics, animated weather sky, and route map" width="920" />
  </picture>
</a>

# Sonido

**The Brazilian React design system: 240+ components, 10 themes with real identities, and zero dependencies.**

[Live docs](https://juninmd.github.io/sonido/) · [Components](docs/componentes.md) · [Themes](docs/guia/temas.md) · [For AI](docs/guia/ia.md) · [Top-10 comparison](docs/comparativo-concorrentes.md)

<br />

<table>
<tr>
<td align="center" width="25%"><b><font size="5">370</font></b><br /><sub>registry components</sub></td>
<td align="center" width="25%"><b><font size="5">10</font></b><br /><sub>complete themes</sub></td>
<td align="center" width="25%"><b><font size="5">0</font></b><br /><sub>runtime dependencies</sub></td>
<td align="center" width="25%"><b><font size="5">7.3 kB</font></b><br /><sub>gzip, Button alone (JS)</sub></td>
</tr>
</table>

[![npm](https://img.shields.io/npm/v/@juninmd/sonido?style=flat-square&color=4766ca&label=npm)](https://www.npmjs.com/package/@juninmd/sonido)
[![Downloads](https://img.shields.io/npm/dm/@juninmd/sonido?style=flat-square&color=3fe3d3&label=downloads/mo)](https://www.npmjs.com/package/@juninmd/sonido)
[![Bundle](https://img.shields.io/bundlephobia/minzip/@juninmd/sonido?style=flat-square&color=f5b73d&label=bundle)](https://bundlephobia.com/package/@juninmd/sonido)
[![CI](https://img.shields.io/github/actions/workflow/status/juninmd/sonido/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/juninmd/sonido/actions/workflows/ci.yml)
[![WCAG 2.2 AA](https://img.shields.io/badge/WCAG%202.2-AA-2fbf71?style=flat-square)](docs/a11y.md)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MIT](https://img.shields.io/badge/license-MIT-f5b73d?style=flat-square)](LICENSE)

<sub><a href="README.md">Português</a> · <b>English</b> · React 19 · pt-BR / en / es · RTL · 1729 tests in CI</sub>

</div>

> Scaffold a whole app with `npx @juninmd/sonido create`, copy ready-made screens with `add`, or import only the CSS you use — under `@layer sonido.*`, with no runtime CSS-in-JS.

---

## Why Sonido

<table>
<tr><td width="50%">

🎨 **8 real themes, not just dark/light**
`dark`, `light`, `hueco-mundo`, `canto`, `canto-claro`, `dracula`, `glass`, `aurora`, `papel`, and `papel-escuro` each swap palette, blur, and button colors. `--sn-*` tokens in oklch, exported as strict DTCG, Tailwind v4, and Figma-ready.

</td><td width="50%">

🧱 **Ready-made screens to copy**
10 full blocks (`Dashboard`, `CheckoutPix`, `Pricing`, `Login`, `AppShell`, …) and 267 shadcn-format items via the CLI. Responsive from 320px to 1280px, covered by CI layout tests.

</td></tr>
<tr><td width="50%">

♿ **WCAG 2.2 AA verified by construction**
Axe across all 10 themes with **zero violations** ([report](docs/a11y.md)), 40–44px targets, visible focus, `forced-colors`, reduced motion, RTL via logical properties, and 1729 tests including APG-pattern keyboard behavior.

</td><td width="50%">

🤖 **Built for AI coding agents**
MCP server (`sonido-mcp`), `registry.json`, `llms.txt`, and `sonido lint` embedding the DS UI rules. Agents build screens against the package's real API — no invented props.

</td></tr>
<tr><td width="50%">

📦 **240+ components, size-budgeted bundle**
Forms, tables, SVG charts, media, data displays, and Brazilian widgets (Pix BR Code, CPF, CNPJ, BRL). Size is locked in CI: 68.6 kB gzip of total CSS, 8.2 kB for Button alone — and **zero dependencies** beyond React.

</td><td width="50%">

🌎 **Brazil and beyond**
Built-in pt/en/es UI strings via `SonidoProvider`, `Intl` formatting in the provider locale (pt-BR by default), runtime `compact|comfortable|spacious` density, and optional Tailwind v4 (`@theme inline`, `@utility`, `@custom-variant`).

</td></tr>
</table>

---

## Tour

<p align="center">
  <img src=".github/assets/novidades.png" alt="Nine Sonido components in the glass theme: liquid glass, candlestick, Sankey, Kanban, funnel, task plan, Gantt, approval card and uptime history" width="920" />
</p>

**New in version 4.** `DiffViewer`, `InlineEdit`, `ErrorSummary`, `ArtifactCard`, `Shortcut` with `useHotkey`, and `RelativeTime`.

<p align="center">
  <img src=".github/assets/novos.png" alt="Six new Sonido components in the Grafite theme: code diff, inline editing, form error summary, artifact cards, keyboard shortcuts and relative dates" width="920" />
</p>

**Glass, data and assistant.** `LiquidGlass`, financial and flow charts, Kanban and AI chat parts, in the `glass` theme. Glass turns opaque when the system asks for less transparency.

<table>
<tr>
<td width="50%"><img src=".github/assets/themes.png" alt="All 10 Sonido themes side by side showing cards, badges, and buttons in each theme's action color" /><br/><b>10 theme identities</b> &ndash; neutral surfaces, firm-cornered buttons, and an action color per <code>data-theme</code>; radii are shared by all 10.</td>
<td width="50%"><img src=".github/assets/gallery.png" alt="Real Sonido components: RouteMap with WCAG 1.4.1 cues, Sunburst, PixCard, TimerCard, Treemap, and Badge" /><br/><b>Component gallery</b> &ndash; SVG charts, Brazilian widgets (Pix BR Code), and live data displays.</td>
</tr>
<tr>
<td colspan="2"><img src=".github/assets/blocks.png" alt="Four ready-made Sonido blocks: Dashboard in dark theme, Pricing in light, Login in Aurora, and Checkout with Pix" /><br/><b>Ready-made blocks</b> &ndash; responsive full-screen flows tested from 320 px to 1280 px and copied on demand via CLI.</td>
</tr>
</table>

<sub>Screenshots captured directly from Storybook stories and <code>dist/sonido.css</code> via <code>npm run screenshots</code>.</sub>

---

## Quick start

<table>
<tr><th width="50%">New app, end to end</th><th width="50%">Existing React 19 project</th></tr>
<tr><td>

```bash
npx @juninmd/sonido create my-app --title "My Store"
cd my-app && npm install && npm run dev
```

Routing, locale provider, themes, and blocks come ready.

</td><td>

```bash
npm install @juninmd/sonido
```

Import only the CSS you use, if you prefer it to the full bundle:

```tsx
import "@juninmd/sonido/css/base.css";
import "@juninmd/sonido/css/Button.css";
```

</td></tr>
</table>

> [!TIP]
> Every [Storybook](https://juninmd.github.io/sonido/) page embeds a live editor with a **Copy code** button — and Vitest mounts those exact examples in CI, so a doc example is a compiling example.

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

Switch theme and density at runtime, or generate your brand theme with verified AA contrast:

```ts
import { createTheme, themeToCss } from "@juninmd/sonido/theme";

document.documentElement.dataset.theme = "aurora";
document.documentElement.dataset.density = "compact"; // "compact" | "comfortable" | "spacious"
const css = themeToCss(createTheme({ accent: "#0ea5e9", mode: "light" }), ':root[data-theme="brand"]');
```

---

## Themes

Each theme is a complete identity — surfaces, blur, shadows, and its own button palette (shared radii) (`--sn-color-btn-*`), all in oklch:

| Theme                | `data-theme`   | Vibe                                |
| -------------------- | -------------- | ----------------------------------- |
| Graphite _(default)_ | `dark`         | Neutral charcoal, ink action        |
| Daybreak             | `light`        | Crisp light porcelain               |
| Hueco Mundo          | `hueco-mundo`  | Architectural noir, sharp corners   |
| Canto                | `canto`        | Green-tinted dark widget            |
| Clear Side           | `canto-claro`  | The luminous Canto                  |
| Dracula              | `dracula`      | Code-editor purple                  |
| Glass                | `glass`        | Frosted translucent glass           |
| Aurora               | `aurora`       | Living gradients over dark          |
| Paper                | `papel`        | Warm editorial light, terracotta    |
| Paper Dark           | `papel-escuro` | Warm charcoal editorial, terracotta |

And `data-theme="auto"` follows the system `prefers-color-scheme` in pure CSS — no JS, no flash.

---

## For AI agents

Sonido is designed to be used by agents without guessing:

```bash
# Package CLI
npx @juninmd/sonido add dashboard checkout-pix
npx @juninmd/sonido lint src blocks

# MCP server (tools: get_component, get_tokens, search_components, review_ui…)
claude mcp add sonido -- npx -y -p @juninmd/sonido sonido-mcp
```

The `registry.json` (370 components, 105 utilities, 10 blocks, 10 themes, tokens) is the single source for the CLI, the MCP server, and `llms.txt` — generated from the TypeScript types and real stories. Details in [Sonido for AI](docs/guia/ia.md).

---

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

- **Explicit cascade layers:** `@layer sonido.tokens,sonido.base,sonido.components,sonido.motion` applied after minification — DS styles lose to your app's in the right way.
- **Per-theme buttons and surfaces:** no primary button uses a fixed color; each theme defines `--sn-color-btn-{primary,secondary,danger}-*` and `--sn-card-*`.
- **`data-slot` contract:** every piece exposes `data-slot` and forwards `...rest`, in the same spirit as the shadcn/Radix ecosystem — without depending on it.
- **Real tree-shaking on both sides:** `./css/<Name>.css` pulls only the shared base and that component's internal dependencies; the JS is a single ESM entry that bundlers shake (measured in CI).
- **Runtime density:** `data-density` scales controls and cells through tokens (`--sn-control-h`, `--sn-cell-*`), no rebuild.

---

## Develop

Requires Node 20+ (CI runs on Node 22).

| Command                                            | What it does                                                                  |
| -------------------------------------------------- | ----------------------------------------------------------------------------- |
| `npm run dev`                                      | Local Storybook at http://localhost:6006 (live editor)                        |
| `npm run check`                                    | Biome + types + DS audit + Vitest (what CI validates)                         |
| `npm run build`                                    | ESM package + TS declarations + DTCG/Tailwind tokens + layered CSS + registry |
| `npm run size`                                     | Verifies all 5 gzip budgets in `dist/`                                        |
| `npm run build:docs`                               | Static Storybook (published on GitHub Pages)                                  |
| `npm run screenshots`                              | Regenerates the `.github/assets/` captures                                    |
| `npm run test:layout` / `test:visual` / `test:app` | 320–1280px layout, visual regression, and generated-app E2E                   |

## Documentation

| Document                                                 | What's in it                                                                                      |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 🚀 [Getting started](docs/guia/comecar.md)               | Setup for Vite, Next.js (`"use client"`), fonts, and base styles                                  |
| 🧩 [Component catalog](docs/componentes.md)              | Full catalog with links to each component's live editor                                           |
| 🎨 [Themes & tokens](docs/guia/temas.md)                 | All 10 themes, `createTheme`, W3C DTCG export, and `--sn-*` tokens                                |
| 💨 [Tailwind CSS v4](docs/guia/tailwind.md)              | Explicit `@layer` order, `@theme inline`, `@custom-variant`, and `@utility` helpers               |
| 🧱 [Ready-made blocks & CLI](docs/guia/cli-e-blocos.md)  | `create`, `add`, `theme`, `tokens`, `lint`, and all 10 blocks                                     |
| 🤖 [Sonido for AI](docs/guia/ia.md)                      | `sonido-mcp`, `llms.txt`, shadcn registry, and `review_ui`                                        |
| 🌎 [i18n, RTL & Brazil](docs/guia/i18n.md)               | `SonidoProvider` (pt/en/es), RTL logical properties, CPF, CNPJ, and Pix                           |
| 🧪 [Quality & accessibility](docs/guia/qualidade.md)     | Axe checks across 10 themes ([report](docs/a11y.md)), visual regression, and size budgets         |
| ⚖️ [Top-10 comparison](docs/comparativo-concorrentes.md) | Sonido vs MUI, AntD, Mantine, Chakra, Radix, React Aria, HeroUI, shadcn, and Bootstrap — measured |
| 🧭 [shadcn/ui comparison](docs/comparativo-shadcn.md)    | Keyboard/focus measured on both sides (50/51 vs 46/51)                                            |

## Contributing

Commits follow **Conventional Commits** (`fix:` releases a patch, `feat:` a minor, and `feat!:` a major via `semantic-release`). See [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md) before opening a pull request. To understand the architecture (or steer an AI agent), see the [system design](docs/SYSTEM_DESIGN.md), [CLAUDE.md](CLAUDE.md), and the [architecture index](docs/arquitetura/README.md).

## Known limitations

- **React 19+ only:** `package.json` requires `react >= 19` and `react-dom >= 19` as `peerDependencies`; there are no Vue, Svelte, or native Web Component adapters.
- **Static CSS token architecture:** runtime customization works through `--sn-*` CSS variables or `createTheme` + `themeToCss`, not a dynamic CSS-in-JS runtime.
- **Visual baselines tied to Linux CI:** reference snapshots in `visual/__screenshots__/` are regenerated on the official Playwright Linux container via `visual-update.yml` to avoid cross-OS font rasterization drift.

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
