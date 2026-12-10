# PR: DTCG estrito preserva oklch (e ganha os z-index)

## Fontes pesquisadas

- W3C Design Tokens Community Group, Format Module 2025.10, schema de cor
  (`schemas/src/2025.10/format/values/color.json`): o enum de `colorSpace` inclui
  `"oklch"`; para oklch os componentes são `[L 0–1, C ≥ 0, H < 360]`; `alpha` é 0–1; e o
  campo `hex` (6 dígitos) é o fallback oficial para ferramentas sem o espaço. Nada além
  dessas chaves é permitido (`additionalProperties: false`).
  <https://github.com/design-tokens/community-group/blob/main/schemas/src/2025.10/format/values/color.json>
- Mesmo schema, `tokenType.json`: os tipos incluem `"number"`, que faltava para as
  camadas z (números puros não são dimension/duration).
  <https://github.com/design-tokens/community-group/blob/main/schemas/src/2025.10/format/tokenType.json>
- Relatório técnico do formato (aliases, divulgação progressiva): o `$value` em string
  `{grupo.token}` continua sendo alias válido, inclusive para tokens com `$type`.
  <https://github.com/design-tokens/community-group/blob/main/technical-reports/format/aliases.md>

## Estado medido antes

O `tokens.dtcg.json` convertia todos os tokens oklch para hex sRGB antes de montar o
estrito. Varredura dos 370 valores oklch de `tokens.css`: 11 estão fora do gamut sRGB
(canal linear até 1,01) e foram clipados; no JSON isso aparecia como componentes `1`
saturados, por exemplo `accent` dark `srgb [1, 0.4157, 0.5569]` e `accent-2`
`srgb [0.6471, 0.4196, 1]` (o violeta `oklch(65.9% 0.212 298.47)` virou outro violeta).
Quem consome o estrito no Figma/Tokens Studio recebia a cor clipada, não a do tema.
Além disso, os 10 tokens `z-*` eram pulados para `cssOnly` por não terem `$type`.

## Decisão

- `dtcgColor` reconhece `oklch(L% C H [/ alpha])` e devolve
  `{ colorSpace: "oklch", components: [L 0–1, C, H], hex }` (hex via conversão existente,
  como fallback da spec). Hex e rgb seguem como antes.
- O build monta o estrito do CSS cru (sem a conversão prévia); `tokens.json` (dialeto
  Tokens Studio) e `tailwind.css` continuam saindo do caminho em hex, sem mudança.
- `z-*` numéricos entram como `{ $type: "number", $value: n }` (inclusive o zero, que o
  filtro antigo descartaria por falsy). A lista `cssOnly` do tema dark cai de 19 para 9
  itens: restam só `color-mix()`, `clamp()`/`ch` e blur, que o formato não descreve.
- Gradientes e sombras passam a carregar as cores oklch dos stops/sombras originais.

## Verificação

`src/test/dtcg.test.ts` refeito sobre o caminho cru: validador aceita srgb e oklch nos
intervalos da spec (e `number`), casos diretos de `dtcgColor` para oklch com/sem alfa e
L em % ou 0–1, `accent-2` dark exato `[0.659, 0.212, 298.47]` com hex `#a56bff`, e os
`z-*` presentes como number fora do `cssOnly`. `npm run check` verde.

## Prints (antes/depois do JSON, 320/390/768/1280)

Amostras renderizadas a partir do próprio `tokens.dtcg.json` (tema dark): cada ladrilho é
pintado com o valor do token e rotula o objeto cru.

- `antes-320.png`, `antes-390.png`, `antes-1280.png`: componentes srgb clipados (`1`).
- `depois-320.png`, `depois-390.png`, `depois-1280.png`: componentes oklch exatos, mesmo
  hex de fallback; a cor exibida é a mesma porque a tela também clipa, mas o dado que
  ferramentas wide-gamut (Display P3) recebem agora é o original.
