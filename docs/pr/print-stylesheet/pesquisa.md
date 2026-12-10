# PR: folha de impressão para os 8 temas (CSS Paged Media)

## Fontes pesquisadas

- CSS Paged Media Module Level 3 (W3C Working Draft, 14 set 2023): define a regra `@page`
  (margens, tamanho do papel, cabeçalhos/rodapés de página) e o modelo de caixas de página.
  No §3.2 "Content outside the page box", a recomendação é explícita: para suprimir uma
  caixa na impressão, use `display: none`; não reposicione elementos para fora da página.
  <https://www.w3.org/TR/css-page-3/>
- CSS Color Adjustment Module Level 1 (CR Snapshot, 16 dez 2025), §4.1 `print-color-adjust`:
  o valor inicial é `economy`, em que o agente pode "ignorar fundos e ajustar o texto para
  ficar escuro o bastante", justamente porque impressoras imprimem sobre papel branco e um
  fundo escuro "gasta uma quantidade enorme de tinta". O valor `exact` pede que as cores
  sejam respeitadas.
  <https://www.w3.org/TR/css-color-adjust-1/>
- O mesmo módulo §2.1: `color-scheme` controla a UI do navegador (scrollbars, controles).

## Estado medido antes

Não havia um único `@media print` em `src/` (busca por `@media print` retornava zero).
Consequências, na captura "antes" (emulação de mídia `print` no Chromium, tema escuro):

1. O tema escuro imprime como tela: fundo near-black com texto claro. No modo `economy` o
   navegador descarta o fundo e resta texto claro sobre papel branco (ilegível) ou, se o
   usuário pedir fundo, tinta escura em página inteira.
2. A moldura de rolagem da tabela (`.sn-table-wrap`, `overflow: auto` + altura limitada)
   imprime só as linhas visíveis na viewport de rolagem: na captura, linhas 4 a 8 somem.
3. `<dialog>` aberto e toast são impressos por cima do conteúdo.
4. Link de texto corrido não mostra o destino, inútil no papel.
5. Sombras, vidro (`backdrop-filter`) e animações vão para o papel sem sentido.

## Decisão

Folha de impressão na base (`base.css`), sem tocar nenhum componente além de três ajustes
de fluxo:

- `@page { margin: 12mm }`: só a margem; não impomos tamanho de papel (A4 x Letter é do
  usuário/impressora).
- `@media print` troca a paleta para os valores oklch claros do tema `light` nos escopos
  `:root`, `[data-theme]`, `.sn-root` e nas 8 classes `sn-theme-*`, com `color-scheme:
  light`. Vale para tema escuro e claro igualmente: a folha é sempre legível e barata.
  Não usamos `print-color-adjust: exact` porque ele só pede ao navegador que respeite as
  cores: manteria o fundo escuro e o gasto de tinta.
- Camadas efêmeras somem com `display: none`: `.sn-dialog`, `.sn-toast(s)`, bolha do
  tooltip, `.sn-dock` e `.sn-scrollprog` (recomendação do §3.2 do Paged Media).
- Sombras, sombra de texto, `backdrop-filter`, transições e animações zerados na impressão
  dentro de `.sn-root`/`body.sn-body`.
- `.sn-link[href^="http"]::after` imprime o destino entre parênteses.
- `DataTable`: a moldura perde a rolagem e a altura (`overflow: visible`, `max-height:
  none` inclusive contra estilo inline), o `thead` vira `table-header-group` (repete em
  cada página) e linhas não partem (`break-inside: avoid`).
- `CodeBlock`: idem para a caixa de código; `Card`: `break-inside: avoid`.

## Verificação

- Novo teste `src/test/print-css.test.ts` trava paleta clara, escopos de tema, lista de
  camadas suprimidas, URL do link e regras de tabela/código/cartão.
- `npm run check` verde; `npm run build` + `npm run size` conferidos (o bloco de impressão
  entra no orçamento com a justificativa no `size.mjs` quando necessário).

## Prints (antes/depois com mídia `print` emulada, 390/768/1280)

Mesma página (título, link, cartão, tabela de 8 linhas com moldura de 180px, código, dialog
aberto e toast) no tema escuro:

- `antes-390.png`, `antes-768.png`, `antes-1280.png`
- `depois-390.png`, `depois-768.png`, `depois-1280.png`

No "depois": paleta clara, as 8 linhas impressas, dialog e toast fora, URL do link visível.
