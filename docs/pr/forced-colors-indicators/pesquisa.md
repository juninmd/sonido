# PR: indicadores que sobrevivem ao Windows High Contrast (forced-colors)

## Fontes pesquisadas

- CSS Color Adjustment Module Level 1 (CR dez 2025), §3 Forced Color Palettes: no modo,
  as cores de propriedades são forçadas para as cores de sistema, `box-shadow` e
  `text-shadow` viram `none`, e `background-image` vira `none` (salvo `url()`). O §3.2
  registra a regra esperada dos UA para SVG (`forced-color-adjust: preserve-parent-color`):
  ilustrações mantêm a cor, o conteúdo da página não.
  <https://www.w3.org/TR/css-color-adjust-1/#forced-colors-det>
- Mesmo documento, §5.2: paletas de emulação light/dark com os valores exatos usados nos
  prints (Canvas branco/preto, Highlight `#37006E`/`#1AEBFF`, GrayText etc.).
  <https://www.w3.org/TR/css-color-adjust-1/#emulated-forced-colors-palette>
- WCAG 2.2, 1.4.11 Non-text Contrast (AA): informação visual necessária para identificar
  componente/estado precisa de 3:1 contra o adjacente. Sem cor própria, quem dá o 3:1 é a
  cor de sistema (CanvasText/Highlight têm contraste garantido pelo SO).
  <https://www.w3.org/TR/WCAG22/#non-text-contrast>

## Estado medido antes

154 dos 186 componentes não têm nenhum bloco `@media (forced-colors: active)`. Na captura
com forced-colors emulado (Chromium), o que some:

- **ProgressBar**: trilho e barra viram Canvas: barra vazia na tela (só "Upload 65%" em texto).
- **Skeleton**: o fundo é gradiente; `background-image: none` apaga as formas. Sobra o
  `aria-busy` para leitor de tela, nada para quem vê.
- **BatteryMeter**: a casca mantém a borda (forçada), mas o preenchimento `Highlight`-less
  vira Canvas: bateria de 40% parece vazia.
- **Avatar**: o círculo hsl vira Canvas; as iniciais flutuam sem forma.
- **Badge sólido**: sem borda e com fundo Canvas, o chip perde a fronteira (o soft se salva
  porque já tinha `border`, forçada para CanvasText).
- **Rating não precisa**: os SVGs mantêm as cores (preserve-parent-color do UA), conferido
  na captura: estrelas douradas e vazias distinguíveis.
- **SegmentedControl já resolvia**: o thumb tem `border: 2px solid Highlight` no modo.

## Decisão

Blocos `@media (forced-colors: active)` pontuais, só onde o estado morava no fundo:

- Badge sólido: `border: 1px solid CanvasText`.
- Avatar: `outline: 1px solid CanvasText` (outline segue o raio no Chromium e não desloca layout).
- ProgressBar: trilho com `border: 1px solid CanvasText`, barra com `background: Highlight`.
- BatteryMeter: preenchimento com `background: Highlight`.
- Skeleton (`.sn-shimmer`): `border: 1px solid GrayText` desenha as formas.

Nada muda fora do modo: as regras vivem dentro da media query.

## Verificação

Novo teste `src/test/forced-colors.test.ts` trava os cinco blocos e o do SegmentedControl.
Capturas com `forcedColors: "active"` emulado antes/depois em 390/768/1280 (ver abaixo):
progresso visível a 65%, bateria com nível, skeleton contornado, avatar circular e badge
sólido com contorno; o rating permanece igual.

`npm run check` e `build` + `size` verdes (o CSS novo fica dentro do orçamento).

## Prints (forced-colors emulado, 390/768/1280)

- `antes-390.png`, `antes-768.png`, `antes-1280.png`
- `depois-390.png`, `depois-768.png`, `depois-1280.png`
