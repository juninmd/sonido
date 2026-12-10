# PR: loop de canvas pausa fora da tela e relê preferência/DPR ao vivo

## Fontes pesquisadas

- MDN, IntersectionObserver (Baseline amplamente disponível desde mar 2019): observa de
  forma assíncrona a interseção do alvo com o viewport; o exemplo canônico da própria
  documentação retorna cedo quando `intersectionRatio <= 0` ("out of view and we do not
  need to do anything").
  <https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver>
- Page Visibility API (já usada pelo hook para `document.hidden`): aba oculta não anima.
- Media Queries 5, `prefers-reduced-motion`: a preferência é dinâmica; navegadores disparam
  `change` no MediaQueryList quando o usuário troca a preferência do sistema.
  <https://www.w3.org/TR/mediaqueries-5/#prefers-reduced-motion>

## Estado medido antes

`useCanvasLoop` (base de BlackHole, PresenceOrb, charts em canvas etc.):

1. Lía `prefers-reduced-motion` uma vez na montagem. Quem liga "reduzir movimento" no SO
   com a página aberta continuava vendo animação até recarregar.
2. Lía `devicePixelRatio` uma vez. Arrastar a janela entre monitores de densidades
   diferentes (comum: notebook 1x + monitor 2x) ou dar zoom mantinha a escala antiga:
   borrão ou renderização 2x à toa.
3. Não observava visibilidade na página: canvas abaixo da dobra animava para sempre,
   queimando CPU/bateria fora da vista. Só a aba oculta pausava.

## Decisão

No mesmo hook, sem mudar a API para quem chama:

- `IntersectionObserver` com `threshold: 0` sobre o canvas: saiu da viewport cancela o
  `requestAnimationFrame`; voltou, religa. Sem a API (testes/SSR), comporta-se como antes.
- `MediaQueryList` com listener de `change`: ligar reduced-motion cancela o loop e pinta o
  quadro parado; desligar religa.
- DPR relido dentro de `size()` a cada `ResizeObserver`, sempre com teto de 2 (zoom e
  troca de monitor disparam resize).
- `visibilitychange` continua, agora com a mesma função nomeada no add e no remove
  (antes o remove passava outra função anônima e nunca removia).

## Verificação

Novo teste `src/test/canvas-loop.test.tsx` com dublês de canvas/IO/RO/matchMedia contando
quadros:

- visível: quadros animados > 1 em 90ms; `ioFire(false)`: contagem congela; `ioFire(true)`:
  volta a crescer. Largura do canvas 200px para 100 CSS x DPR 2.
- `mq.set(true)`: último quadro é o parado (`still: true`) e a contagem congela; voltar
  religa.
- DPR 2 -> 1 -> 3 com resize: largura 200 -> 100 -> 200 (teto 2).

`npm run check` verde (1041 testes) e `build` + `size` verdes (limite de `dist/index.js`
de 144,5 para 145,5 kB com justificativa no `size.mjs`).

## Prints (história real do BlackHole, quadro parado por reduced-motion)

Capturas da história `movimento-blackhole--exemplo` no Storybook montado, tema escuro,
com `prefers-reduced-motion: reduce` emulado para o quadro parado ser comparável:

- `antes-320.png`, `antes-390.png`, `antes-768.png`, `antes-1280.png`
- `depois-320.png`, `depois-390.png`, `depois-768.png`, `depois-1280.png`

A evidência funcional é a contagem de quadros do teste; os prints mostram que a pintura
(quadro parado, readout e botão) não muda em nenhuma resolução.
