# PR: TextArea sem medir o que o navegador já sabe fazer (field-sizing)

## Fontes pesquisadas

- MDN, propriedade `field-sizing` (Baseline 2026, disponível em todos os navegadores
  atuais desde junho de 2026; não funciona em navegadores antigos): `content` faz o
  controle ajustar o tamanho ao conteúdo, parando nos limites de min/max e rolando o que
  passar. Detalhes relevantes para textarea: os atributos `rows`/`cols` são ignorados
  nesse modo; quem manda é `min-height`/`max-height` (com `lh` = altura da linha do
  próprio campo); ao atingir o teto de altura, aparece a scrollbar interna.
  <https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/field-sizing>
- CSS Form Control Styling Level 1 (especificação da propriedade):
  <https://www.w3.org/TR/css-forms-1/#propdef-field-sizing>

## Estado medido antes

O `TextArea` media manualmente a cada render (`useLayoutEffect` sem array de deps): lia
`getComputedStyle` (line-height, paddings), lia `scrollHeight` (força layout síncrono),
escrevia `height` em px, com piso `minRows` e teto `maxRows`/expandido. Funciona, mas é
trabalho que o navegador já faz de graça a partir de 2026, repetido a cada tecla (o estado
interno de valor muda a cada onChange). O CSS ainda declarava `field-sizing: fixed` de
propósito para o JS mandar.

O TextField já tinha metade do caminho: o textarea dele usa `field-sizing: content` com
`min-height` em `lh` sob `@supports`. Faltava o TextArea, que tem min/max configuráveis.

## Decisão

Progressive enhancement com as duas vias:

- `TextArea.css`: sob `@supports (field-sizing: content)`, o campo vira
  `field-sizing: content` com piso/teto em `lh` calculados das variáveis `--sn-ta-min` e
  `--sn-ta-max` (mais o padding vertical do controle, como o cálculo antigo).
- `TextArea.tsx`: emite essas variáveis a partir de `minRows` e de
  `maxRows`/`expandedRows` (respeitando o `style` de quem chama), e o efeito de medição
  retorna cedo quando `CSS.supports("field-sizing: content")` é verdade. Sem suporte, o
  caminho em px fica intacto.
- `rows` continua sendo passado no fallback (é ignorado no modo content, como manda a MDN).

Medição no Chromium (página estática com as classes e as mesmas variáveis, 4 resoluções):

| campo         | antes (fixed, rows=3) | depois (content)        |
| ------------- | --------------------- | ----------------------- |
| curto         | 87px                  | 85px (3 linhas)         |
| longo (30 l.) | 87px (cortado, rola)  | 238px (10 linhas, rola) |
| vazio         | 87px                  | 85px (3 linhas)         |

## Verificação

Novo teste `src/test/textarea-field-sizing.test.tsx` (4 casos): com suporte, nenhuma
altura inline e variáveis 4/12; expandido troca o teto para 20; sem suporte, altura em px
fixada pelo fallback; `style` do consumidor preservado.

`npm run check` verde. Visual: em navegador com field-sizing a altura vem do piso/teto em
`lh`; diferenças de 1-2px contra o cálculo antigo podem aparecer nas histórias, dirá o CI.

## Prints (antes/depois, 320/390/768/1280)

- `antes-320.png`, `antes-390.png`, `antes-768.png`, `antes-1280.png`
- `depois-320.png`, `depois-390.png`, `depois-768.png`, `depois-1280.png`

No "depois" o campo longo cresce até o teto de 10 linhas e rola por dentro; curto e vazio
ficam no piso de 3.
