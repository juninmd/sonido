<div align="center">

<img src=".github/assets/hero.png" alt="Sonido components: animated weather sky, scene alerts, score duel and thinking bubble" width="100%" />

# Sonido

**A React design system with personality: dark-first glass, color with meaning and motion that responds to touch.**

[![npm](https://img.shields.io/npm/v/@juninmd/sonido?color=ff3d6e&label=npm)](https://www.npmjs.com/package/@juninmd/sonido)
[![CI](https://github.com/juninmd/sonido/actions/workflows/ci.yml/badge.svg)](https://github.com/juninmd/sonido/actions/workflows/ci.yml)
[![Docs](https://img.shields.io/badge/docs-live-7c5cff)](https://juninmd.github.io/sonido/)
[![MIT](https://img.shields.io/badge/license-MIT-f5b73d)](LICENSE)

[**Live docs**](https://juninmd.github.io/sonido/) · [Português](README.md) · [Get started](#get-started) · [AI agents](#for-ai-agents) · [i18n](#languages-and-rtl)

</div>

---

## Why Sonido

|                             |                                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------------ |
| 🧩 **97 components**        | From Button to an animated weather sky, DatePicker, Combobox, TreeView and a virtualized list.   |
| 🎨 **8 themes + yours**     | Switch with `data-theme`. Generate a brand theme from one color with AA contrast guaranteed.     |
| ✨ **Motion with intent**   | Tactile springs, confetti, canvas scenes. All of it honors `prefers-reduced-motion`.             |
| ♿ **Accessible**           | WCAG 2.1 AA audited with axe on every component in all 8 themes: [report](docs/a11y.md).         |
| 🤖 **AI-native**            | MCP server, `llms.txt` and a shadcn-compatible registry, so agents write correct Sonido code.    |
| 🌎 **Global, Brazil-first** | Built-in pt, en and es strings, RTL, plus CPF/CNPJ/ZIP masks and Pix payments.                   |
| 📦 **Light**                | React is the only dependency. ESM, tree-shakeable, one CSS file, `"use client"` for Next.js RSC. |
| 🧱 **Ready-made screens**   | Dashboard, login, Pix checkout and settings: `npx @juninmd/sonido add dashboard`.                |
| 🎛️ **Figma and Tailwind**   | W3C DTCG tokens (Tokens Studio) and a Tailwind v4 `@theme` that follows the active theme.        |

## Get started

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

Add `class="sn-body"` to `<body>` to inherit the theme's font, color and background.

## Blocks and CLI

<img src=".github/assets/blocks.png" alt="Sonido blocks: sales dashboard, login, Pix checkout and settings, in different themes and on mobile" width="100%" />

```bash
npx @juninmd/sonido create my-app          # full app from scratch: responsive shell, routes and screens
npx @juninmd/sonido init --theme auto     # creates src/sonido.tsx; auto follows the OS light/dark setting
npx @juninmd/sonido add dashboard login   # copies screens into src/blocks: the code is yours
npx @juninmd/sonido theme "#0ea5e9"       # brand theme with AA contrast
npx @juninmd/sonido tokens --format dtcg --out tokens.json
npx @juninmd/sonido lint src              # UI check: spacing, text size, targets, clutter, overflow
```

Blocks are also on the shadcn registry (`npx shadcn add https://juninmd.github.io/sonido/r/block-login.json`) and in the MCP server (`get_block`).

**Tailwind v4:** `@import "@juninmd/sonido/tailwind.css";` enables `bg-sn-surface`, `text-sn-text-dim`, `rounded-sn` and friends, mapped to the `--sn-*` variables. **Figma:** `@juninmd/sonido/tokens.json` is W3C DTCG, one set per theme.

## For AI agents

**MCP server** (Claude Code, Claude Desktop, Cursor, VS Code):

```json
{ "mcpServers": { "sonido": { "command": "npx", "args": ["-y", "-p", "@juninmd/sonido", "sonido-mcp"] } } }
```

| Tool                | What it does                                                               |
| ------------------- | -------------------------------------------------------------------------- |
| `search_components` | Find components by intent ("upload", "date", "pix")                        |
| `get_component`     | Real props (type, required, docs), import line and a ready-to-paste demo   |
| `list_components`   | Catalog by group                                                           |
| `get_tokens`        | `--sn-*` tokens for any theme                                              |
| `create_theme`      | Brand theme from one color, AA contrast guaranteed                         |
| `validate_usage`    | Reviews generated TSX: unknown imports, missing required props, raw colors |
| `get_guidelines`    | UI rules: layout, spacing and type scale, states, accessibility            |
| `review_ui`         | Reviews TSX or CSS against the UI rules before you ship                    |

Also: [`llms.txt`](https://juninmd.github.io/sonido/llms.txt), [`llms-full.txt`](https://juninmd.github.io/sonido/llms-full.txt) and `npx shadcn add https://juninmd.github.io/sonido/r/date-picker.json`.

## Languages and RTL

```tsx
<SonidoProvider locale="es-AR" dir="ltr" messages={{ close: "Cerrar" }}>
  …
</SonidoProvider>;
```

Dates, numbers and every built-in component string (accessible labels, statuses, buttons) follow `locale`. pt, en and es ship built in; anything else falls back to English and accepts `messages`. An explicit prop (`label`, `clearLabel`…) always wins. Components use logical CSS properties and mirror under `dir="rtl"`. The docs toolbar switches language and direction for any example.

## Brand theme

```ts
import { createTheme, themeToCss } from "@juninmd/sonido/theme";
const css = themeToCss(createTheme({ accent: "#0ea5e9", mode: "light" }), ':root[data-theme="brand"]');
```

## Components

Layout, Actions, Forms, Display, Feedback, Surfaces, Navigation, Data, Widgets, Assistant, Motion and Themes. See the [Portuguese README](README.md#componentes) for the full table, or the [live docs](https://juninmd.github.io/sonido/) for every component with a live editor and "Copy code".

## Development

```bash
npm install
npm run dev          # Storybook at http://localhost:6006
npm run check        # lint + types + design-system audit + tests
npm run build        # package in dist/ (+ registry.json for the MCP server)
npm run a11y:report  # axe on every example × 8 themes → docs/a11y.md
npm run test:visual  # visual regression with Playwright (after build:docs)
```

Releases are automatic on merge to `main` via semantic-release and Conventional Commits.

## License

[MIT](LICENSE) © juninmd
