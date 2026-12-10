# PR: Avatar sem cor crua, com o pior matiz travado por teste (WCAG 1.4.3)

## Fontes pesquisadas

- WCAG 2.2, critério 1.4.3 Contrast (Minimum) (AA): texto precisa de 4,5:1, exceto texto
  grande (18pt, ou 14pt em negrito) que precisa de 3:1.
  <https://www.w3.org/TR/WCAG22/#contrast-minimum>
- Understanding 1.4.3 (WAI): 14pt negrito equivale a ~18,5px; os limiares 4,5:1 e 3:1 não
  se arredondam (4,499:1 não passa); e, por causa do antialiasing, vale mirar acima do
  mínimo normativo. Técnica suficiente G18.
  <https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html>
- Auditoria do próprio Sonido (`scripts/audit.mjs`): a única advertência de `main` era
  "Avatar: cores cruas no CSS: #fff". A regra do repositório é cor crua só em token.

## Estado medido

O Avatar sem foto pinta o fundo com `hsl(matiz 50% 30%)`, onde o matiz vem do nome
(`utils/hue.ts`, djb2 mod 360) e o texto era `#fff` cru. Varredura dos 360 matizes contra
branco: o pior caso é o matiz 60 (verde-oliva `#737326`), com 4,99:1. Passa de 4,5:1, mas
a inicial só conta como texto grande em avatar de 49px ou mais (fonte = 38% do tamanho,
negrito); em 24px e 40px ela é texto normal e depende dos 4,5:1. Não havia nenhum teste
travando isso: mudar saturação/luz no futuro poderia empurrar um matiz para baixo do AA
sem ninguém perceber.

## Decisão

Trocar `#fff` por `var(--sn-color-on-media)` (branco definido uma vez no bloco `:root`,
herdado pelos 8 temas; é o token já usado para texto sobre mídia em Artwork e
VideoControls). Pixel idêntico hoje, zero cor crua, e o valor continua acompanhando o
token se um dia houver um tema com mídia clara. A auditoria passa a ter zero avisos.

Novo teste `src/test/avatar-contrast.test.ts` varre os 360 matizes a cada `npm run test` e
exige >= 4,5:1 no pior caso, além de proibir cor crua no CSS do Avatar e conferir que
`on-media` segue branco e único.

## Prints (antes/depois, 320/390/768/1280)

Iniciais em 6 matizes e 3 tamanhos (24/40/64px), tema escuro e claro, sobre o CSS-fonte:

- `antes-320.png`, `antes-390.png`, `antes-768.png`, `antes-1280.png`
- `depois-320.png`, `depois-390.png`, `depois-768.png`, `depois-1280.png`

Antes e depois são pixel-idênticos (o token vale o mesmo branco); a evidência da troca é a
auditoria zerada e o teste de contraste, não a foto.
