# PR: borda de controle com contraste não-textual de verdade (WCAG 1.4.11)

## Fontes pesquisadas

- WCAG 2.2, critério 1.4.11 Non-text Contrast (AA), Recomendação W3C de 12 dez 2024:
  <https://www.w3.org/TR/WCAG22/#non-text-contrast>
- Understanding 1.4.11 (WAI): "Ensure meaningful visual cues achieve 3:1 against the
  background"; "if a control has visible content... a border is only required when there is
  no other visual way to identify the presence of the control"; e o aviso de que o 3:1 é um
  limiar que não se arredonda (2.999:1 não passa) e de que linhas finas perdem contraste no
  antialiasing, então vale exceder o mínimo.
  <https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html>
- Técnicas citadas pelo Understanding: G195 (indicador de foco/suporte visível), F78
  (falha por remover indicador), e o exemplo de campo de texto com borda #767676 sobre fundo
  claro (Fig. 32). O campo do Sonido tem rótulo, mas a borda é o único sinal da área editável
  quando o campo está vazio e sem foco.

## Estado medido antes (script sobre tokens.css convertido para sRGB)

`--sn-color-border-control` é a borda de campo, checkbox, switch e radio. O fundo interno do
campo é `--sn-color-surface-2` (TextField.css) e o lado externo é o fundo da página.
Razões de contraste antes:

| tema        | vs surface-2 (fundo do campo) | vs bg |
| ----------- | ----------------------------- | ----- |
| dark        | 3.36                          | 3.87  |
| light       | 3.12                          | 3.35  |
| hueco-mundo | 3.12                          | 3.45  |
| canto       | 3.14                          | 3.78  |
| canto-claro | 3.10                          | 3.06  |
| dracula     | 3.13                          | 4.19  |
| glass       | 3.04                          | 3.81  |
| aurora      | 3.05                          | 3.53  |

Ou seja: passava raspando nos dois lados, a menos de 0,15 do limiar em vários temas, e só
0,04 acima do mínimo em `glass` contra o fundo do campo. Qualquer arredondamento de cor no
build (oklch para hex nos testes) ou antialiasing de tela joga para baixo de 3:1.

## Decisão

Mover só a luminosidade (L) do oklch de `--sn-color-border-control` em cada tema, mantendo
croma e matiz, até atingir com folga: >= 3,8:1 contra surface-2, >= 3,6:1 contra surface e

> = 3,4:1 contra bg. Não se mexe em nenhum componente: é troca de token, vale para tudo que
> usa a variável. O bloco `data-theme="auto"` repete o tema claro e foi ajustado junto (há um
> teste, theme-auto, que guarda essa paridade).

Depois (razões):

| tema        | vs surface-2 | vs bg | vs surface |
| ----------- | ------------ | ----- | ---------- |
| dark        | 3.81         | 4.40  | 4.14       |
| light       | 3.84         | 4.12  | 4.52       |
| hueco-mundo | 3.83         | 4.25  | 4.07       |
| canto       | 3.83         | 4.60  | 4.25       |
| canto-claro | 3.84         | 3.80  | 4.16       |
| dracula     | 3.81         | 5.10  | 4.60       |
| glass       | 3.81         | 4.79  | 4.29       |
| aurora      | 3.83         | 4.44  | 4.18       |

## Verificação

- Novo teste `src/test/border-control-contrast.test.ts`: cobra >= 3,6:1 contra surface-2,
  > = 3,5:1 contra surface e >= 3,3:1 contra bg nos 8 temas (piso normativo 3:1 com folga).
- `npm run check` (lint, tipos, auditoria, testes) verde, com a nota de que o teste do
  BlackHole em `faxina.test.tsx` é flaky na suite cheia em main (passa isolado, já na
  baseline antes deste PR).

## Prints (mesma tela, antes e depois, em 3 resoluções + matriz completa no PR)

Campos reais (classes do TextField) nos 8 temas, capturados com Chromium sobre o CSS-fonte
(`scripts/lib/print.mjs`):

- `antes-320.png`, `antes-390.png`, `antes-1280.png`
- `depois-320.png`, `depois-390.png`, `depois-1280.png`

Em 320 e 390px os campos ocupam a largura toda; em 1280px a pilha vertical se mantém para
comparação 1:1. A diferença visível é maior nos temas claros (borda escureceu) e no `glass`
(borda clareou).
