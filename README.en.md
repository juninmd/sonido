<div align="center">

<a href="https://juninmd.github.io/sonido/">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/assets/banner-light.png" />
    <img src=".github/assets/banner-dark.png" alt="Sonido: React design system. Dashboard with an animated weather sky, stats, area chart, calendar, player and calls, all real components from the library" width="100%" />
  </picture>
</a>

<h3>The React design system with personality.</h3>

110+ accessible components, 8 themes you switch with one attribute, ready-made screens,<br />
a CLI that scaffolds the whole app and an MCP server so your AI agent writes correct code.

<br />

[![npm](https://img.shields.io/npm/v/@juninmd/sonido?style=flat-square&color=ff3d6e&label=npm)](https://www.npmjs.com/package/@juninmd/sonido)
[![Downloads](https://img.shields.io/npm/dm/@juninmd/sonido?style=flat-square&color=7c5cff&label=downloads)](https://www.npmjs.com/package/@juninmd/sonido)
[![CI](https://img.shields.io/github/actions/workflow/status/juninmd/sonido/ci.yml?style=flat-square&label=CI)](https://github.com/juninmd/sonido/actions/workflows/ci.yml)
[![Docs](https://img.shields.io/github/actions/workflow/status/juninmd/sonido/docs.yml?style=flat-square&label=docs&color=3fe3d3)](https://juninmd.github.io/sonido/)
[![TypeScript](https://img.shields.io/badge/TypeScript-types%20included-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![WCAG 2.1 AA](https://img.shields.io/badge/WCAG%202.1-AA-2fbf71?style=flat-square)](docs/a11y.md)
[![MIT](https://img.shields.io/badge/license-MIT-f5b73d?style=flat-square)](LICENSE)

**[Live docs](https://juninmd.github.io/sonido/)** &nbsp;·&nbsp;
**[Get started](#get-started-in-1-minute)** &nbsp;·&nbsp;
**[Themes](#8-themes-one-attribute)** &nbsp;·&nbsp;
**[AI agents](#built-for-ai-agents)** &nbsp;·&nbsp;
**[Contributing](CONTRIBUTING.md)** &nbsp;·&nbsp;
**[Português](README.md)**

</div>

<br />

## Why Sonido

<table>
  <tr>
    <td width="33%" valign="top">
      <h4>🧩 110+ components</h4>
      From Button to an animated weather sky, with DataTable, DatePicker, Combobox, charts, TreeView and a virtual list. Typed, keyboard-ready and ARIA-correct.
    </td>
    <td width="33%" valign="top">
      <h4>🎨 8 themes + yours</h4>
      <code>data-theme="aurora"</code> and done. Generate a brand theme from one color with AA contrast guaranteed.
    </td>
    <td width="33%" valign="top">
      <h4>♿ Truly accessible</h4>
      Every example audited with axe in all 8 themes: <a href="docs/a11y.md">0 violations</a>. Visible focus, 44px touch targets.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h4>🧱 Screens and CLI</h4>
      <code>npx @juninmd/sonido create</code> builds a responsive app with dashboard, customers, checkout, pricing and login. The code is yours.
    </td>
    <td valign="top">
      <h4>🤖 AI-native</h4>
      MCP server, <code>llms.txt</code> and a shadcn-compatible registry: agents look up the real props instead of guessing.
    </td>
    <td valign="top">
      <h4>✨ Motion with intent</h4>
      Tactile springs, confetti, canvas scenes. All of it honors <code>prefers-reduced-motion</code>.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h4>📦 Light</h4>
      React is the only dependency. ESM, tree-shakeable, one CSS file, <code>"use client"</code> for Next.js. Importing only <code>Button</code> costs 2 kB.
    </td>
    <td valign="top">
      <h4>🌎 Global, Brazil-first</h4>
      Built-in pt, en and es strings, RTL via logical properties, CPF/CNPJ/ZIP masks and Pix payments.
    </td>
    <td valign="top">
      <h4>🎛️ Figma and Tailwind</h4>
      W3C DTCG tokens for Tokens Studio and a Tailwind v4 <code>@theme</code> that follows the active theme.
    </td>
  </tr>
</table>

## Get started in 1 minute

**New app** with a responsive shell, routes and ready-made screens:

```bash
npx @juninmd/sonido create my-app --locale en-US
cd my-app && npm install && npm run dev
```

**Existing project** (React 18 or 19):

```bash
npm install @juninmd/sonido
```

```tsx
import { useState } from "react";
import { Button, DatePicker, SonidoProvider } from "@juninmd/sonido";
import "@juninmd/sonido/styles.css";

export function App() {
  const [date, setDate] = useState<Date | null>(null);
  return (
    <SonidoProvider locale="en-US">
      <DatePicker label="Delivery date" value={date} onChange={setDate} />
      <Button>Confirm</Button>
    </SonidoProvider>
  );
}
```

**Only the CSS you use.** `styles.css` ships all 128 components (~37 kB gzip). To load less, import the base and each component; a component file already includes what it uses inside (`PosterCard` brings `Artwork`, `Dialog` brings `Button`):

```tsx
import "@juninmd/sonido/css/base.css"; // tokens, themes, focus and motion
import "@juninmd/sonido/css/Button.css";
import "@juninmd/sonido/css/Card.css";
```

Add `class="sn-body"` to `<body>` to inherit the theme's font, color and background.

> [!TIP]
> Every page of the [live docs](https://juninmd.github.io/sonido/) has a live editor: change the code, see the result and hit **Copy code** to take it with its imports.

## Showcase

<img src=".github/assets/gallery.png" alt="Sonido components: AlertCard with animated scenes, Sunburst, Duel, TimerCard, ThinkingBubble, PixCard, Treemap and Heatmap" width="100%" />

| Group          | Highlights                                                                                    |
| -------------- | --------------------------------------------------------------------------------------------- |
| **Layout**     | `Container` · `Grid` · `Section` · `Stack` · `Text`                                           |
| **Forms**      | `Form` (zod) · `Combobox` · `DatePicker` · `MaskedField` · `FileUpload` · `Slider` · `Switch` |
| **Data**       | `DataTable` · `AreaChart` · `DonutChart` · `BarChart` · `Treemap` · `Heatmap` · `VirtualList` |
| **Navigation** | `Sidebar` · `CommandPalette` (Ctrl+K) · `Tabs` · `Stepper` · `TreeView` · `Dock`              |
| **Surfaces**   | `Card` · `Dialog` · `Drawer` · `Popover` · `Carousel` · `Lightbox` · `Accordion`              |
| **Feedback**   | Stacked `Toast` · `Alert` · `DataState` · `Skeleton` · `EmptyState` · `SaveIndicator`         |
| **Widgets**    | `WeatherSky` · `AlertCard` · `CallCard` · `TimerCard` · `PlayerCard` · `PixCard`              |
| **Assistant**  | `ThinkingBubble` · `SpeechBubble` · `PresenceOrb` · `RadialMenu` · `EmojiBurst`               |

Full catalog with descriptions: [docs/componentes.md](docs/componentes.md) (Portuguese) or the [live docs](https://juninmd.github.io/sonido/).

## 8 themes, one attribute

<img src=".github/assets/themes.png" alt="The same card in all 8 themes: Sonido dark, Sonido light, Hueco Mundo, Canto, Canto light, Dracula, Glass and Aurora" width="100%" />

```ts
document.documentElement.dataset.theme = "aurora";
```

Every visual value comes from `--sn-*` tokens, also available in JS (`@juninmd/sonido/tokens`). For your brand:

```ts
import { createTheme, themeToCss } from "@juninmd/sonido/theme";

const css = themeToCss(createTheme({ accent: "#0ea5e9", mode: "light" }), ':root[data-theme="brand"]');
```

Follow the OS setting with `followSystemTheme()`. **Tailwind v4:** `@import "@juninmd/sonido/tailwind.css";` enables `bg-sn-surface`, `rounded-sn` and friends. **Figma:** `@juninmd/sonido/tokens.json` is W3C DTCG, one set per theme.

## Ready-made screens

<img src=".github/assets/blocks.png" alt="Sonido screens: sales dashboard on desktop and mobile, customers, Pix checkout, pricing in the light theme, login in Aurora and settings" width="100%" />

```bash
npx @juninmd/sonido add dashboard login checkout-pix   # copies screens into src/blocks
npx @juninmd/sonido add button dialog                  # or just components, with their dependencies
npx @juninmd/sonido theme "#0ea5e9"                    # brand theme with AA contrast
npx @juninmd/sonido lint src                           # UI check: spacing, text size, targets, overflow
```

`dashboard`, `customers`, `checkout-pix`, `pricing`, `settings`, `login`, `not-found`, `data-table-recipe` and `app-shell`. Each one passes axe in all 8 themes and is tested from 320px to 1920px. Also on the shadcn registry: `npx shadcn add https://juninmd.github.io/sonido/r/block-login.json`.

## Built for AI agents

```bash
claude mcp add sonido -- npx -y -p @juninmd/sonido sonido-mcp
```

```json
{ "mcpServers": { "sonido": { "command": "npx", "args": ["-y", "-p", "@juninmd/sonido", "sonido-mcp"] } } }
```

| Tool                | What it does                                                               |
| ------------------- | -------------------------------------------------------------------------- |
| `search_components` | Find components by intent ("upload", "date", "pix")                        |
| `get_component`     | Real props (type, required, docs), import line and a ready-to-paste demo   |
| `list_components`   | Catalog by group                                                           |
| `get_tokens`        | `--sn-*` tokens for any theme                                              |
| `list_blocks`       | Ready-made screens to start from                                           |
| `get_block`         | Full source of a screen, with icons and CSS                                |
| `create_theme`      | Brand theme from one color, AA contrast guaranteed                         |
| `validate_usage`    | Reviews generated TSX: unknown imports, missing required props, raw colors |
| `get_guidelines`    | UI rules: layout, spacing and type scale, states, accessibility            |
| `review_ui`         | Reviews TSX or CSS against the UI rules before you ship                    |

Also: [`llms.txt`](https://juninmd.github.io/sonido/llms.txt), [`llms-full.txt`](https://juninmd.github.io/sonido/llms-full.txt) and `npx @juninmd/sonido rules --out AGENTS.md`.

## Languages and RTL

```tsx
<SonidoProvider locale="es-AR" dir="ltr" messages={{ close: "Cerrar" }}>
  …
</SonidoProvider>;
```

Dates, numbers and every built-in component string follow `locale`. pt, en and es ship built in; anything else falls back to English and accepts `messages`. An explicit prop always wins. Components mirror under `dir="rtl"`.

## Quality you can check

- **Accessibility:** [axe report](docs/a11y.md) for every example in all 8 themes.
- **Tested examples:** the test suite mounts every docs example, so the code you copy works.
- **Visual regression:** Playwright screenshots of every component on every PR.
- **End to end:** each PR scaffolds an app with `sonido create` and tests every route at 12 widths and on 7 devices.
- **Size budget:** `npm run size` fails CI if gzip goes over budget.
- **Semantic versions:** [CHANGELOG](CHANGELOG.md) generated on every release by semantic-release.

## Contributing

Bug reports, components, themes, translations and docs are welcome. Read the [contributing guide](CONTRIBUTING.md) (Portuguese) and [open an issue](https://github.com/juninmd/sonido/issues/new/choose).

```bash
git clone https://github.com/juninmd/sonido && cd sonido
npm install
npm run dev     # Storybook at http://localhost:6006
npm run check   # lint, types, design-system audit and tests
```

## License

[MIT](LICENSE) © juninmd
