# PR: diálogos dispensáveis pelo navegador (closedby)

## Fontes pesquisadas

- MDN, elemento `<dialog>`, atributo `closedby`: três valores (`any` = light dismiss por
  clique fora + Esc + mecanismo do desenvolvedor; `closerequest` = ação da plataforma (Esc)
  - mecanismo; `none` = só mecanismo). Sem atributo válido, dialog aberto com `showModal()`
    se comporta como `closerequest`. A página traz ainda a nota de acessibilidade: o Esc deve
    fechar modal, e o comportamento vem do navegador.
    <https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog>
- HTML Standard, seção do elemento dialog (origem do atributo e dos eventos `cancel`/`close`).

## Estado medido antes

Todos os diálogos do DS já fechavam Esc (via `onCancel`) e clique no fundo (via `onClick`
comparando `target`), mas o fechamento era 100% JavaScript nosso, reimplementando o que a
plataforma passou a fazer sozinha. Sondagem com clique real do mouse no Chromium atual
(que já expõe `closedBy` no elemento):

| atributo                  | clique fora fecha? | evento `close`? |
| ------------------------- | ------------------ | --------------- |
| (ausente)                 | não                | não             |
| `closedby="any"`          | sim, fechou        | sim             |
| `closedby="closerequest"` | não                | não             |

Ou seja: sem o atributo, o light dismiss nativo nunca acontece; o nosso `onClick` é o
único caminho, e qualquer dialog novo que esquecer o handler nasce sem clique-fora.

## Decisão

Declarar a intenção no elemento, mantendo os handlers atuais como fallback:

- `Dialog` (clássico e em partes), `Drawer`, `CommandPalette` e `Lightbox`:
  `closedby="any"` (o fundo já fecha neles hoje).
- `AlertDialog`: `closedby="closerequest"` — confirmação destrutiva não fecha por clique
  fora de propósito (documentado no componente); Esc continua valendo.
- Os cinco ganham `onClose` sincronizando o estado React: quando o navegador fecha por
  conta própria (light dismiss/Esc), o evento `close` volta para `setOpen(false)` em vez de
  deixar o estado aberto com o elemento fechado. Sem suporte ao atributo (navegadores
  antigos), o comportamento é exatamente o de hoje.

Invokers (`commandfor`/`command`) ficam de fora: mudariam a forma como Trigger monta, e o
ganho aqui é só o fechamento declarativo.

## Verificação

`src/test/dialog-closedby.test.tsx`: `Dialog` com `closedby="any"` e evento `close`
sincronizando `onOpenChange(false)`; `AlertDialog` com `closerequest`; `Drawer` com
`any`. `npm run check`, `build` e `size` verdes.

## Prints (antes/depois, 320/390/1280)

Diálogo aberto idêntico nos dois estados (a mudança é comportamental, não visual):

- `antes-320.png`, `antes-390.png`, `antes-1280.png`
- `depois-320.png`, `depois-390.png`, `depois-1280.png`
