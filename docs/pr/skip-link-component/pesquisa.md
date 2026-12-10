# PR: SkipLink, o componente que faltava (WCAG 2.4.1)

## Fontes pesquisadas

- WCAG 2.2, critério 2.4.1 Bypass Blocks (A) e Understanding: técnica suficiente G1 é
  "Adding a link at the top of each page that goes directly to the main content area";
  sem ele, usuário de teclado pode precisar de dezenas de Tabs até o miolo (dor física
  citada no texto), e magnifier/leitores repetem o bloco em toda página.
  <https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html>
- O `VisuallyHidden` focusable do DS já documentava o padrão G1 na própria história
  ("Use para ... o link Pular para o conteúdo"), mas o bloco AppShell não o usou:
  reimplementou o selo à mão em `blocks.css` (`.sn-blk-skip`, texto fixo em português,
  fora do `SonidoProvider`).

## Estado medido antes

- Nenhum componente `SkipLink` no pacote (186 pastas).
- O único skip link real era o do AppShell, com CSS duplicado no bloco e texto hardcoded
  "Pular para o conteúdo" (ignora locale/RTL do provedor).
- Quem monta app do zero com o template cai no mesmo caminho manual ou no
  `VisuallyHidden focusable` em fluxo, que empurra o layout ao aparecer.

## Decisão

Componente dedicado seguindo as convenções do repo (pasta, CSS `sn-`, tokens, export
alfabético, história com editor ao vivo):

- `SkipLink`: destino padrão `#conteudo`, texto padrão via `messages.skipToContent`
  (nova chave em pt/en/es), selo `fixed` fora da tela que aparece no foco com o anel do
  DS — o visual do AppShell, agora no pacote e sem reflow.
- AppShell passa a usar `<SkipLink href="#conteudo" />` e o CSS `.sn-blk-skip` sai do
  `blocks.css` (o bloco continua autocontido: importa do pacote como todos os blocos).
- `VisuallyHidden focusable` continua existindo para casos em fluxo; o SkipLink é o
  padrão de página inteira.

## Verificação

- `src/test/skiplink.test.tsx`: padrão `#conteudo` + texto pt, destino/texto próprios,
  locale en pelo provedor. O teste de exemplos monta a história nova.
- `npm run check` (inclui auditoria: história presente, export presente) e
  `build` + `size` verdes.

## Prints (selo focado pelo teclado, 320/390/768/1280)

- `antes-320.png`, `antes-390.png`, `antes-768.png`, `antes-1280.png` (link manual do bloco)
- `depois-320.png`, `depois-390.png`, `depois-768.png`, `depois-1280.png` (componente)

Mesmo selo no canto; no depois, sem sublinhado de link e com tipografia do DS.
