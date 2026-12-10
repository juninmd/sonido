# PR: regiões roláveis não pulam quando a scrollbar aparece

## Fontes pesquisadas

- MDN, propriedade `scrollbar-gutter` (Baseline 2024, todos os navegadores atuais desde
  dezembro de 2024): `auto` (inicial) só cria a calha quando o conteúdo transborda;
  `stable` reserva a calha sempre (com scrollbar clássica). É a técnica documentada para
  "prevent unneeded layout changes as the content growing or shrinking causes the
  scrollbar to appear/disappear". Com scrollbar overlay a propriedade não tem efeito.
  <https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-gutter>
- CSS Overflow Module Level 3, § scrollbar-gutter (especificação).
- WCAG 2.2, 3.2.3 Consistent Navigation/identificação não trata disto diretamente; o
  argumento aqui é de estabilidade visual (layout shift de conteúdo que cruza o limite de
  overflow: filtros de paleta, busca que volta a ter resultados, listas que carregam).

## Estado medido antes

Varredura de `overflow: auto`/`overflow-y: auto` em `src/components`: 17 regiões
roláveis de componentes, nenhuma com `scrollbar-gutter`. Sondagem no Chromium headless
(scrollbar overlay, a que não consome espaço): o efeito clássico não aparece aqui, mas a
contratualidade da reserva aparece: com `stable`, a largura útil do conteúdo fica
constante nos dois estados (curto e longo); sem ela, a reserva é zero no curto e nasce no
longo, que em sistemas de scrollbar clássica (Windows/Linux desktop) é um salto de largura
de ~15px no miolo de qualquer lista que cruza o limite (busca, filtro, paginação infinita).

## Decisão

`scrollbar-gutter: stable` nas 17 regiões roláveis de componente: ScrollArea, tabela do
DataTable e do Table, código, listas de Combobox/SelectMenu/paleta, conteúdo do Drawer e
da Sidebar, letra do Lyrics, horários do TimePicker, VirtualList, colunas do WheelPicker,
prévisualizações do ThemeEditor/ThemeGenerator, grade de dicas e lista de comentários.
Campos de texto (`textarea`/`input` com overflow para rolagem interna) ficam de fora: a
calha permanente dentro do campo só rouba largura de digitação.

## Verificação

`src/test/scrollbar-gutter.test.ts` trava as 17 regiões. Sondagem refeita depois (mesma
página, conteúdo curto → longo):

| região     | antes (curto → longo) | depois (curto → longo)           |
| ---------- | --------------------- | -------------------------------- |
| ScrollArea | 356 → 356 (overlay)   | 346 → 346 (calha de 10px sempre) |
| tabela     | 356 → 356 (overlay)   | 346 → 346 (calha de 10px sempre) |

Em scrollbar clássica o "antes" vira 356 → ~341 (a calha nasce no overflow); o "depois"
permanece constante, que é a propriedade que a spec descreve.

`npm run check`, `build` e `size` verdes.

## Prints (antes/depois, 390/768/1280)

Regiões já com conteúdo longo (a calha aparece como respiro à direita do conteúdo):

- `antes-390.png`, `antes-768.png`, `antes-1280.png`
- `depois-390.png`, `depois-768.png`, `depois-1280.png`
