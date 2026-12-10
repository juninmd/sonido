# PR: auditoria de Text Spacing (WCAG 1.4.12) com correções pontuais

## Fontes pesquisadas

- WCAG 2.2, critério 1.4.12 Text Spacing (AA): sem perda de conteúdo/função ao impor
  line-height >= 1,5, espaçamento de parágrafo >= 2em, letter-spacing >= 0,12em e
  word-spacing >= 0,16em.
  <https://www.w3.org/TR/WCAG22/#text-spacing>
- Understanding 1.4.12 (WAI): figuras de falha são texto cortado (vertical/horizontal) e
  sobreposto (F104); técnicas suficientes C36/C35; o texto em ellipsis pode passar se o
  conteúdo continuar disponível (revelado no foco/ativação ou na página destino).
  <https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html>

## Sondagem (antes)

Página com 16 grupos de componentes (botões, badge, paginação, abas, segmented, chips,
accordion, cartão, tabela, calendário, item da paleta, ActivityCard, AppHeader, StatTile)
sob o override exato do critério, em 320/390/768/1280. Medição por elemento
(`scrollHeight-clientHeight`, `scrollWidth-clientWidth`, overflow computado):

- **Corte vertical: nenhum.** Todos os controles de texto usam `min-height` (crescem com a
  linha de 1,5), exceto dois: paginação (`height: 36px`, folga de 11,5px sobre a linha de
  22,5px) e dia do calendário (`height: clamp(30px, 9.5vw, 44px)`, folga de 7,5px em 320px).
  Passavam por pouco; qualquer aumento extra de fonte cliparia.
- **Truncamento horizontal: só as linhas únicas por design** (`nowrap` + ellipsis):
  título/subtítulo do ActivityCard (207-279px de texto fora da caixa) e a marca do
  AppHeader (2px em 320px). O texto integral está no DOM (leitor de tela lê), mas quem vê
  não tinha como revelar.
- Nenhuma rolagem horizontal de página (320 = viewport em todas as larguras).

## Decisão

- Paginação e dia do calendário: `height` → `min-height` (mesmo valor/clamp). A 1,5 de
  line-height nada muda visualmente; se a linha crescer, o controle acompanha.
- ActivityCard: título/subtítulo string ganham atributo `title` (revelação no hover do
  texto truncado); nó React não ganha title falso.
- AppHeader: link da marca ganha `title` com o nome completo.
- As demais linhas ellipsis do DS (nomes de arquivo, itens de menu etc.) já trazem o texto
  no DOM e truncam por design em uma linha; ficam fora deste PR para não redesenhar cada
  lista, e a sondagem acima cobre os padrões de altura fixa, que era o risco real de corte.

## Verificação

`src/test/text-spacing.test.tsx` trava os dois `min-height` e os dois `title`.
`npm run check`, `build` e `size` verdes. Sondagem refeita depois: zero corte vertical;
só as três linhas ellipsis conhecidas, agora com revelação no componente real.

## Prints (override 1.4.12 aplicado, 320/390/768/1280)

- `antes-320.png`, `antes-390.png`, `antes-768.png`, `antes-1280.png`
- `depois-320.png`, `depois-390.png`, `depois-1280.png`

Antes e depois são visualmente iguais (era esse o ponto: já passava, agora passa com folga
estrutural em vez de aritmética).
