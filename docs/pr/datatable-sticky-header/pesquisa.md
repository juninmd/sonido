# PR: DataTable com cabeçalho fixo de verdade (stickyHeader)

## Fontes pesquisadas

- CSS Positioned Layout Module Level 3 (WD out 2025), §2/§3.4: sticky é relativo ao
  scrollport do ancestral rolável mais próximo; os insets são a distância das bordas do
  scrollport; cada caixa sticky se desloca sozinha dentro do seu bloco continente.
  <https://www.w3.org/TR/css-position-3/#sticky-pos>
- WCAG 2.2, 1.4.10 Reflow: tabelas de dados são a exceção clássica de layout em duas
  dimensões (rolagem dentro da região é aceitável); 2.4.11 Focus Not Obscured vale também
  dentro de regiões roláveis (a técnica C43, scroll-padding, é a mesma do PR da base).
  <https://www.w3.org/TR/WCAG22/#reflow>
- Understanding 2.4.11: "sticky headers/footers" são o exemplo típico de quem esconde o foco.
  <https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html>

## Estado medido antes

Descoberta da auditoria: `.sn-table th` já tinha `position: sticky; top: 0` havia tempos,
mas sem altura máxima na região o truque não tinha onde rolar: o cabeçalho só fixava se o
consumidor descobrisse sozinho que precisava dar `max-height` na região via CSS de fora.
E, com a região rolando, o item focado pelo teclado parava sob o cabeçalho fixo (mede-se
abaixo: botão focado nos primeiros 8px da região, cabeçalho ocupando até 37px: só um fio
do anel de foco aparecia).

## Decisão

Prop `stickyHeader` (opt-in) + `maxHeight` (comprimento CSS qualquer):

- `.sn-table-wrap--sticky` ganha `max-height: var(--sn-table-max-h, min(70vh, 560px))`:
  a região rola por dentro, a página não.
- `scroll-padding-top` de 48px na região: o item focado desce para baixo do cabeçalho
  (37px) em vez de sumir sob ele.
- Sem a prop, nada muda (a região continua crescendo com a tabela, como hoje).

## Verificação

`src/test/datatable-sticky.test.tsx`: sem prop sem classe/variável; com prop, classe e
`--sn-table-max-h: 300px`; CSS com max-height padrão e scroll-padding. `npm run check`,
`build` e `size` verdes.

Sondagem no Chromium (região de 300px, 30 linhas, botão do item 12 colado no topo e focado):

| estado | botão focado na região        | cabeçalho ocupa até |
| ------ | ----------------------------- | ------------------- |
| antes  | 8-40px (29px sob o cabeçalho) | 37px                |
| depois | 159-191px (inteiro visível)   | 37px                |

## Prints (região rolada + foco no item 12, 390/768/1280)

- `antes-390.png`, `antes-768.png`, `antes-1280.png`
- `depois-390.png`, `depois-768.png`, `depois-1280.png`

No "antes" só aparece o fio rosa do anel de foco sob o cabeçalho; no "depois" o botão
"Abrir item 12" está inteiro e focado, com o cabeçalho preso no topo da região.
