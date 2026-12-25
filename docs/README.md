# Documentação do Sonido

A referência interativa de cada componente está na **[documentação](https://juninmd.github.io/sonido/)** (com exemplo ao vivo e editor em cada componente; o [Storybook](https://juninmd.github.io/sonido/storybook/) continua como playground). Os guias abaixo explicam como usar o Sonido no seu projeto.

## Guias

| Guia                                            | Para quê                                                                                    |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [Começar](guia/comecar.md)                      | Instalação, Vite, Next.js, fontes e o primeiro componente                                   |
| [Componentes](componentes.md)                   | Catálogo de 143 componentes em destaque (370 no registry), tons, estados e utilitários      |
| [Temas e tokens](guia/temas.md)                 | Os 10 temas, tokens `--sn-*`, tema da marca, Figma e Tailwind                               |
| [Telas prontas e CLI](guia/cli-e-blocos.md)     | `create`, `add`, `theme`, `tokens`, `lint` e as 10 telas prontas                            |
| [Sonido para IA](guia/ia.md)                    | Servidor MCP, `llms.txt`, registry do shadcn e regras de UI                                 |
| [Idiomas, RTL e Brasil](guia/i18n.md)           | `SonidoProvider`, pt/en/es, RTL, CPF, CNPJ e Pix                                            |
| [Arquitetura (system design)](SYSTEM_DESIGN.md) | Visão geral, módulos, build, CI e decisões; índice em [arquitetura/](arquitetura/README.md) |
| [Qualidade](guia/qualidade.md)                  | Acessibilidade, testes, regressão visual e orçamento de tamanho                             |

## Relatórios

- [Acessibilidade](a11y.md): axe em todos os exemplos nos 10 temas.
- [Telas prontas](blocos.md): capturas no desktop e no celular.

## Projeto

- [Guia de contribuição](../CONTRIBUTING.md)
- [Histórico de versões](../CHANGELOG.md)
- [Código de conduta](../CODE_OF_CONDUCT.md)
- [Segurança](../SECURITY.md)
- [Suporte](../SUPPORT.md)

## De onde veio cada peça

O Sonido junta o melhor dos apps do juninmd. Cada componente nasceu resolvendo um problema real antes de virar biblioteca.

| Origem                                        | O que trouxe                                                                                                              |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| games-gallery                                 | Dock com ampliação, Hero, Card com tilt, AmbientBackdrop, ProgressRing, CountUp, Toast                                    |
| nerd-watch                                    | Tokens base, CommandPalette, Carousel, NavRail, BarChart, Artwork, confete                                                |
| canto-widget                                  | Tema Hueco Mundo e os 5 skins do canto, WeatherSky, AlertCard com 19 cenas, RouteMap, AgendaRail, Tabs, DataTable         |
| pobre-lingo                                   | Botão tátil, curva de mola, Rating e ProgressBar gamificados                                                              |
| mika                                          | PresenceOrb, ThinkingBubble, SpeechBubble, RadialMenu, EmojiBurst, PageHeader, StatTile, ToggleCard, SaveIndicator, Bento |
| ai-session-monitor                            | ThemeSwitcher, MeterCard                                                                                                  |
| franca-segura · eleicoes-radar · treta-aovivo | Heatmap, RadialClock, Odometer, Stamp, LiveBadge, Duel                                                                    |
| faxina                                        | Treemap, Sunburst, ScanProgress, BlackHole, Tray, formatadores pt-BR e o release com semantic-release e commitlint        |
| fast-news                                     | WordWheel, ForceGraph, Lightbox e ScrollProgress                                                                          |
