# PR: cinco componentes respondem ao próprio tamanho, não ao da janela

## Fontes pesquisadas

- MDN, "CSS container queries": a query vale para descendentes do container mais próximo;
  `container-type: inline-size` aplica contenção de layout/style/tamanho inline; o caso de
  uso canônico é o componente reutilizado em áreas diferentes da página "without needing
  to know specifically where it will be placed each time" (ex.: card na barra lateral).
  <https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries>
- O guia lista fallbacks para navegadores sem container queries (grid/flex + media query).
  O Sonido já exige plataforma moderna em várias peças (anchor positioning, dialog nativo,
  field-sizing), então não duplicamos as regras nas duas sintaxes: sem container queries,
  o comportamento volta a ser o de duas colunas até o limite do flex/grid quebrar sozinho.

## Estado medido antes

Nove componentes ainda tinham `@media (max-width: …)`. Numa janela de 1280px com barra
lateral de 340px (print "antes"), o `KeyValueList` espremia rótulo/valor em duas colunas,
o `SortableList` mantinha a meta espremida contra o título em duas linhas, e o `Lyrics`
cinema mantinha a fonte gigante de tela cheia. A regra de tela estreita existia, mas
perguntava para a janela errada.

## Decisão (nem todos podem)

Uma container query estiliza **descendentes** do container, nunca o próprio elemento.
Auditando os nove:

- **Convertidos** (`container-type: inline-size` na raiz + `@media` → `@container`):
  AlertDialog (480px, o diálogo é o container dos botões do rodapé), KeyValueList (520px),
  SortableList (520px), PageHeader (640px) e Lyrics (640px). As regras miram filhos.
- **Ficaram na viewport, de propósito**: Bento, Hero e ThemeEditor estilizam a si mesmos
  na regra estreita (grade do Bento, `min-height` do Hero, grade do editor): virar
  container exigiria um wrapper novo no markup. Dock é `fixed`: `container-type` aplica
  contenção de layout, que prende descendentes fixos ao container e quebraria o dock.

## Verificação

`src/test/container-queries.test.ts` trava os cinco convertidos (container na raiz, zero
`@media (max-width)`) e os quatro mantidos. `npm run check` verde; `build` + `size`
verdes. O risco visual é em histórias onde os componentes vivem num painel estreito de
Storybook: eles podem empilhar onde antes só empilhavam com a janela estreita.

## Prints (antes/depois, 320/390/1280 — o caso decisivo é 1280 com sidebar de 340px)

- `antes-320.png`, `antes-390.png`, `antes-1280.png`
- `depois-320.png`, `depois-390.png`, `depois-1280.png`

Em 1280px depois: o KV empilha (valor sob o rótulo), a meta do Sortable some e o título
cabe em uma linha, e a letra do Lyrics cinema diminui, tudo dentro da barra de 340px com a
janela larga. Em 320/390 o resultado é o mesmo dos dois lados (a janela inteira é estreita).
