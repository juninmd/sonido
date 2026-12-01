---

name: sonido-a11y
description: Revisão de acessibilidade WCAG 2.2 AA dos componentes Sonido nos 8 temas, com axe-core no Storybook. Use ao criar ou mudar componente, cor ou tema.
---

# Revisão de acessibilidade do Sonido

1. `npm run build:docs` e sirva `storybook-static` (ex.: `npx http-server storybook-static -p 6006`).
2. Para cada história `*--exemplo` (lista em `storybook-static/index.json`) e cada tema
   (`dark`, `light`, `hueco-mundo`, `canto`, `canto-claro`, `dracula`, `glass`, `aurora`),
   abra `iframe.html?id=<id>&globals=theme:<tema>` com Playwright em `reducedMotion: "reduce"` e rode axe-core
   com as tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa` (ou `npm run a11y:report`).
3. Corrija na fonte, nesta ordem de preferência:
   - **Contraste**: ajuste o token do tema (`src/tokens/tokens.css`), não o componente. Texto sobre selo sólido claro usa `--sn-color-on-tint`.
   - **ARIA**: `aria-controls` só aponta para ids que existem; regiões roláveis recebem `tabIndex={0}` e rótulo; nada interativo dentro de interativo.
   - **Teclado**: listas com foco itinerante (setas, Home, End), Esc fecha camadas, foco volta ao gatilho.
   - **Foco visível** (2.4.7 e 1.4.11): o anel é `var(--sn-ring)`, com linha sólida de 2px na cor `accent-2` (3:1 ou mais sobre o fundo). Nunca `outline: none` sem pôr o anel no lugar. Em alto contraste (`forced-colors`) a sombra some: `base.css` troca por contorno `Highlight`. Botão escondido que recebe foco usa `.sn-visually-hidden-focusable`, não `.sn-visually-hidden`.
   - **Alvo** (2.5.8): 24×24px no mínimo (`--sn-hit-min`), ou espaço equivalente em volta.
   - **Arrastar** (2.5.7): todo gesto de arrastar tem alternativa por clique ou toque simples.
   - **RTL**: use propriedades lógicas (`inset-inline-start`, `margin-inline-end`, `text-align: start`), não `left`/`right`.
4. Rode de novo até zero violações e registre no PR o que mudou.

O addon `@storybook/addon-a11y` também mostra as violações no painel "Accessibility" do Storybook (`npm run dev`).
