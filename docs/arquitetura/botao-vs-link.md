# Botão, link e contraste

Regra do design system: **botão faz ação, link navega**, e o visual de cada um não se mistura.

## Regras

1. **Botão e controle nunca sublinham.** `Button` (todas as variantes, inclusive `link`), abas, chips, itens de menu e `role="button"` ficam sem `text-decoration: underline`. A variante `link` é um botão de texto: cor de destaque, peso 600 e fundo tingido no hover.
2. **Link de verdade em texto corrido usa `.sn-link`** (`src/base.css`): sublinhado sempre visível, porque só a cor não basta (WCAG 1.4.1 uso de cor). Em navegação, cabeçalho e rodapé, o contexto já indica que é link e o sublinhado pode ficar só no hover.
3. **Termo com definição** (`AnnotatedText`) usa sublinhado pontilhado, o padrão de `abbr`/glossário, que não se confunde com link.
4. **Contraste:** texto 4,5:1, texto grande e componentes de UI 3:1, em todos os 10 temas. Os estados hover, foco e desabilitado seguem a mesma conta (desabilitado é isento pela WCAG, mas deve continuar legível).
5. **Alvo:** 44px no toque (`--sn-hit-min`), 24px é o mínimo absoluto da WCAG 2.5.8.
6. **Foco visível** com `--sn-ring`, e `forced-colors` mantém contorno.

## O que impede regressão

- `scripts/css-rules.mjs`, regra `control-underline`: falha o CI se um seletor de botão, aba, chip ou item de menu sublinhar (exceção só com `/* sonido-lint-ignore: motivo */`). Roda em `npm run audit:ds` e em `src/test/css-antipatterns.test.ts`.
- `src/test/link-vs-button.test.ts`: variante `link` sem sublinhado, `.sn-link` sublinhada, contraste 4,5:1 de ghost e link nos 10 temas.
- `npm run a11y` (axe-core no Storybook, `wcag21a` e `wcag22aa`) e a skill `sonido-a11y`.

## Fontes consultadas

- WCAG 2.2: 1.4.1 Use of Color, 1.4.3 Contrast, 1.4.11 Non-text Contrast, 2.4.7 Focus Visible, 2.5.8 Target Size (w3.org/TR/WCAG22).
- Técnicas G183 (contraste 3:1 do link com o texto ao redor mais sublinhado/foco) e F73 (falha: link só distinguível pela cor).
- Nielsen Norman Group: "Beyond Blue Links: Make Clickable Elements Obvious" e "Buttons vs. Links".
- Adrian Roselli: "Don't Use Links as Buttons" e "Buttons and links" (semântica e visual).
- Refactoring UI (hierarquia de botões, ghost e link como ação terciária).
- Referências de sistema: Primer (links sublinhados em texto), Material 3 (text button sem sublinhado), Radix Themes e shadcn/ui (variante `link` é opt-in).
- Ferramentas: axe-core (via Storybook), cálculo de contraste por tema no Vitest, Biome, Playwright para regressão visual e layout 320 a 1280px.
