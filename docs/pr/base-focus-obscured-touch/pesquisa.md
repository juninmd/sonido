# PR: foco não obscurecido no rodapé e toque sem atraso (WCAG 2.2)

## Fontes pesquisadas

- WCAG 2.2, critério 2.4.11 Focus Not Obscured (Minimum) (AA): ao receber foco de teclado,
  o componente não pode ficar totalmente escondido por conteúdo do autor.
  Understanding 2.4.11: os vilões típicos são headers/footers fixos; técnica suficiente
  C43 ("Using CSS scroll-padding to un-obscure content"); falha comum F110 (header/footer
  fixo escondendo o item focado).
  <https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html>
- WCAG 2.2, 2.5.8 Target Size (Minimum) (AA) e 2.5.5: alvos de 24px (o Sonido já usa
  40/44px); aqui o problema complementar é a latência do toque.
  <https://www.w3.org/TR/WCAG22/#target-size-minimum>
- MDN, propriedade `touch-action` (Baseline amplamente disponível desde set 2019):
  `manipulation` liga pan e pinch-zoom e desliga gestos não padrão como o zoom de toque
  duplo; "disabling double-tap to zoom removes the need for browsers to delay the
  generation of click events when the user taps the screen".
  <https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/touch-action>

## Estado medido antes

A base tinha `scroll-padding-top: 72px` e nada no rodapé. Sondagem com Chromium: página
com header fixo de 56px e barra inferior fixa de 76px (altura típica do Dock), 40 botões,
tabulando com o teclado e medindo o retângulo do elemento focado:

| resolução | Tab | botão focado   | resultado sem a correção                        |
| --------- | --- | -------------- | ----------------------------------------------- |
| 320x640   | 11  | Ação 11 (40px) | 593-633px, barra começa em 564: todo escondido  |
| 390x844   | 15  | Ação 15 (40px) | 801-841px, barra começa em 768: todo escondido  |
| 768x1024  | 19  | Ação 19 (40px) | 985-1025px, barra começa em 948: todo escondido |
| 1280x800  | 23  | Ação 23 (40px) | 761-801px, barra começa em 724: todo escondido  |

O navegador não rola porque o item está "dentro" do viewport; a barra fixa é que o cobre.
É o caso F110 literal. E nenhum controle declarava `touch-action`, então o navegador
podia segurar o primeiro toque esperando o segundo (zoom de toque duplo): busca por
`touch-action: manipulation` em `src/` retornava zero.

Um detalhe medido no caminho: pôr o `scroll-padding-bottom` só na div `.sn-root` não
funciona quando ela não é o scroller. O scroller da página é o viewport, então o padding
precisa ir para `:root`; a declaração na raiz da peça fica para roladores internos.

## Decisão

Em `base.css`:

- `:root` ganha `scroll-padding-top: 72px` (o que já existia só na raiz da peça) e
  `scroll-padding-bottom: calc(--sn-space-7 + --sn-space-3 + safe-area)` = 76px + inset,
  a altura típica do dock. A regra `.sn-root`/`body.sn-body` mantém os dois paddings para
  roladores internos.
- Controles (a, button, input, select, textarea e roles button/tab/menuitem/option/
  switch) dentro de qualquer peça `sn-`, ou sendo uma peça, ganham
  `touch-action: manipulation` e `-webkit-tap-highlight-color: transparent`. Quem arrasta
  (Carousel, Slider, Sortable etc.) define o próprio `touch-action` na camada de
  componentes, que vence a base.

## Verificação

- Novo teste `src/test/base-touch-scroll.test.ts` trava os três pontos.
- Sondagem refeita depois da correção (mesma sequência de Tab): botão focado inteiro acima
  da barra em todas as resoluções:

| resolução | botão focado depois | topo da barra |
| --------- | ------------------- | ------------- |
| 320x640   | Ação 11 em 298-338  | 564           |
| 390x844   | Ação 15 em 400-440  | 768           |
| 768x1024  | Ação 19 em 542-582  | 948           |
| 1280x800  | Ação 23 em 482-522  | 724           |

## Prints (Tab sequencial até o passo que escondia o foco)

- `antes-320.png`, `antes-390.png`, `antes-768.png`, `antes-1280.png`
- `depois-320.png`, `depois-390.png`, `depois-768.png`, `depois-1280.png`

No "antes" de 390px não dá para ver qual botão está focado (ele está sob o dock); no
"depois", o Ação 15 focado aparece com o anel de foco acima da barra.
