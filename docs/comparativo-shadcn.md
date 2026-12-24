# Sonido x shadcn/ui: comparativo verificado

Medido em 2026-12-07 sobre a main (2.52.0). O que foi medido e o que não foi estão separados de propósito.

## Cobertura de componentes

Dos 59 nomes do shadcn/ui, 57 existem no Sonido com o mesmo nome (conferido nos exports do pacote). Faltam dois nomes, com equivalente:

- `Chart`: o Sonido tem `AreaChart`, `BarChart`, `DonutChart`, `GroupedBarChart`, `Sparkline`, `RadarChart` e outros, sem o wrapper `ChartContainer` do shadcn.
- `Toast`: existem `Toaster`, `Sonner` e o `ToastProvider`.

O Sonido tem 390 exports; boa parte não existe no shadcn (blocos de telas, utilitários de Pix e CPF, temas, gráficos, mídia).

## Teclado e foco (Chromium real, mesmo roteiro nos dois lados)

51 comportamentos em Dialog, Menu e submenus, Tabs, Accordion, Popover, Tooltip, RadioGroup, Switch, Select e Combobox. O lado shadcn foi medido nos primitivos que ele usa: `radix-ui` e `cmdk`.

|                                   | Sonido | Radix / cmdk |
| --------------------------------- | :----: | :----------: |
| Comportamentos que passam (de 51) |   50   |      46      |

- O único ❌ do Sonido é `role=tabpanel` na história de Tabs, que não monta painéis (com `hasPanels` o painel existe).
- Os 5 ❌ do Radix são, em boa parte, ruído do roteiro (Home/End e Tab no menu, setas no RadioGroup com `aria-label`, `aria-describedby` só com a dica aberta). Não contam como vitória do Sonido.
- Em Select (`SelectMenu` x Radix Select), submenus e Combobox (x cmdk) o resultado é empate: todos passam nos dois.

Roteiros: `behave.js` e `behave2.js`, com as páginas mínimas do Radix, em `/mnt/project-files/sonido/comparacao-real/`.

## Acessibilidade (axe, WCAG 2.2 A e AA)

Sonido: 202 componentes e blocos × 10 temas, 0 violações (`docs/a11y.md`); `SelectMenu` também com a lista aberta, em desktop e celular. O shadcn não publica relatório equivalente, então não há número do outro lado.

## Visual

Lado a lado em `/mnt/project-files/sonido/comparacao-real/visual-sonido-vs-shadcn-*.png`. O site `ui.shadcn.com` estava bloqueado, então o shadcn nesses prints é uma réplica dos tokens e classes do estilo new-york (claro e escuro). Não é o código oficial.

## Onde o Sonido ganha

- 10 temas prontos e tokens `--sn-*` (o shadcn tem claro e escuro).
- Textos em pt, en e es, RTL e utilitários brasileiros.
- Funciona com e sem Tailwind.
- Blocos de telas, CLI, servidor MCP e relatório de acessibilidade publicado.
- Select, RadioGroup e Switch nativos disponíveis, mais o `SelectMenu` personalizado.

## Onde o Sonido perde ou não foi provado

- Comunidade, adoção e anos de uso em produção do Radix.
- Modelo de copiar o código para o projeto (o Sonido é um pacote).
- Não medido: leitores de tela reais (NVDA, VoiceOver), toque, RTL no teclado, Calendar, DatePicker, Toast, Carousel e Resizable, e o código oficial do shadcn lado a lado.
