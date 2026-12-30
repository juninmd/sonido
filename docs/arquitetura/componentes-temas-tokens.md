# Componentes, temas e tokens

Volta: [índice](README.md) · [visão geral](../SYSTEM_DESIGN.md)

## Anatomia de um componente

```
src/components/Button/
  Button.tsx   # props estendem HTMLAttributes, JSDoc nas props (vira get_component)
  Button.css   # só classes sn-*, só var(--sn-*)
  index.ts
```
Mais: export em `src/index.ts` (alfabético), `src/stories/Button.stories.tsx` com a constante `code` (exemplo do editor ao vivo, montado por `examples.test.tsx`).

Contrato (testado em `src/test/shadcn-contract.test.tsx`): `data-slot` kebab-case na raiz, `className` e `...rest` repassados, `ref` onde houver `forwardRef`, `style` do componente vence o do usuário. Exceções: raízes fragmento/portal/Provider.

Textos internos vêm de `useSonido().messages` (`SonidoProvider`, pt/en/es). Prefira propriedades lógicas (`inset-inline-*`) para RTL. Textos de dados e formatação: `src/utils` (CPF, CNPJ, BRL, Pix).

## Vocabulário

- **tone**: `accent`, `violet`, `aqua`, `gold`, `success`, `warning`, `danger`, `info`, `neutral` (nomes antigos ficam como alias obsoleto). Cor tem função: índigo = ação, violeta = foco, aqua = progresso, dourado = destaque.
- **Estados de dados**: `loading`, `error`, `onRetry`, vazio automático via `DataState`.
- **Layout**: `Container`, `Section`, `Stack`, `Grid`; espaço só da escala `xs..3xl`.

## Temas e tokens

Dez temas via `data-theme`: `dark` (padrão), `light`, `hueco-mundo`, `canto`, `canto-claro`, `dracula`, `glass`, `aurora`, `papel`, `papel-escuro`.

```mermaid
flowchart LR
  R[":root = dark"] --> L[light]
  R --> H[hueco-mundo]
  R --> Ca[canto / canto-claro]
  R --> Dr[dracula]
  R --> G[glass]
  R --> Au[aurora]
  R --> Pa[papel / papel-escuro]
  R --> X[createTheme accent: tema da marca]
```

Grupos de tokens: `color`, `space`, `radius`, `shadow`, `text`, `font`, `dur`, `ease`, `gradient`, `sig`, `amb`, `glass`, mais densidade e `--sn-control-h` (40px mouse, 44px toque). Regras: token novo precisa dos 10 temas; durações zeram com movimento reduzido; cores fixas só na allowlist de `scripts/audit.mjs`.

Superfícies de controle: `--sn-color-field` (fundo do campo), `--sn-color-track` (trilho de SegmentedControl, abas em pílula, SubTabs, ToggleGroup e FilterChips) e `--sn-color-thumb` (opção escolhida). Elas derivam da paleta pelo `color-scheme` do tema, então tema novo não precisa declarar as três. A cor de ação cheia fica para o botão principal, a data escolhida e o filtro ligado.

Saídas geradas de `tokens.css` por `scripts/build-tokens.mjs`: `dist/tokens.json` e `tokens.dtcg.json` (W3C DTCG, para Figma/Style Dictionary) e `dist/tailwind.css` (`@theme inline` apontando para `var(--sn-*)`). `src/tokens/index.ts` espelha os valores em JS.

## Blocos

`blocks/*.tsx` importam só de `@juninmd/sonido`, `react` e `./icons`, porque a CLI copia o arquivo como está. CSS em `blocks.css` (`sn-blk-*`). Manifesto em `blocks.json`.

## Cores em oklch

As cores de `src/tokens/tokens.css` são escritas em `oklch(L% C H)`, convertidas dos hex originais sem perda (as 418 cores resolvem aos mesmos pixels sRGB no Chromium). Cor nova entra em oklch; `scripts/lib/oklch.mjs` converte de volta para hex nos exports (`tokens.json`, DTCG, Tailwind) e nos testes de contraste, que continuam em sRGB.
