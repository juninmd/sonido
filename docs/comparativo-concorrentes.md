# Sonido x top 10 do ecossistema React

Medido em 2026-12-10; a coluna do Sonido foi revista contra o código em 2026-12-23 (a 3.20.0 trouxe seletor de período, `SonidoIcon` e teste de hidratação, e o `useForm` e o `useDataTable` já estavam no pacote). Downloads: API pública do npm (última semana). Estrelas/forks: API do GitHub. Bundle: Bundlephobia (entrada principal do pacote, gzip, sem tree-shaking de uso). Contagens de componentes dos concorrentes não são comparáveis entre si (cada um conta de um jeito), então a comparação de cobertura é por capacidade, não por número.

O comparativo anterior, só contra o shadcn/ui, está em [comparativo-shadcn.md](comparativo-shadcn.md).

## O ranking (downloads na última semana)

|   # | Pacote                  | Downloads/sem | ★ GitHub | Modelo                      |
| --: | ----------------------- | ------------: | -------: | --------------------------- |
|   1 | `radix-ui`              |       30,3 mi | 19,8 mil | Primitivos headless         |
|   2 | `shadcn` (CLI)          |       18,9 mi |  130 mil | Copiar código (sobre Radix) |
|   3 | `@mui/material`         |       16,1 mi |   99 mil | Design system completo      |
|   4 | `react-aria-components` |        9,2 mi |   16 mil | Primitivos + hooks (Adobe)  |
|   5 | `bootstrap`             |        8,6 mi |  175 mil | Framework CSS               |
|   6 | `antd`                  |        5,9 mi |  101 mil | Design system enterprise    |
|   7 | `@mantine/core`         |        4,3 mi |   32 mil | Design system completo      |
|   8 | `@chakra-ui/react`      |        2,5 mi |        — | Design system completo      |
|   9 | `react-bootstrap`       |        1,8 mi |   23 mil | Bootstrap em React          |
|  10 | `@heroui/react`         |        1,2 mi |   31 mil | Design system (Tailwind)    |
|   — | `@juninmd/sonido`       |      17,2 mil |        1 | Design system completo      |

Logo abaixo do top 10: Fluent UI (`@fluentui/react-components`, 736 mil/sem, 313 kB gzip, 62 deps), Polaris (486 mil), Tamagui (369 mil, RN+web), Carbon (220 mil), Primer (80 mil). O `shadcn` aqui é o download da CLI: os componentes são copiados para o projeto, então download de pacote não mede uso de componente.

## Capacidade comparada

● completo · ◐ básico/parcial · ○ não tem · — não se aplica ao modelo

| Capacidade                           |       Sonido        |       MUI       |        AntD         |    Mantine     |     Chakra     |         Radix         |   React Aria   |    HeroUI     |    shadcn    |       Bootstrap*        |
| ------------------------------------ | :-----------------: | :-------------: | :-----------------: | :------------: | :------------: | :-------------------: | :------------: | :-----------: | :----------: | :---------------------: |
| Componentes visuais prontos          |          ●          |        ●        |          ●          |       ●        |       ●        |           ○           |       ◐        |       ●       |      ●       |            ●            |
| Primitivos acessíveis (foco/teclado) |          ●          |        ●        |          ◐          |       ●        |       ●        |           ●           |       ●        |       ●       |  ● (Radix)   |            ○            |
| Temas / tokens                       |     ● 10 temas      |    ● objeto     |      ● tokens       |   ● CSS vars   |    ● tokens    |           ○           |  ○ (Spectrum)  |  ● Tailwind   |  ● CSS vars  |            ◐            |
| Dark mode pronto                     |          ●          |        ●        |          ●          |       ●        |       ●        |           ○           |       ◐        |       ●       |      ●       |            ●            |
| i18n de textos internos              |     ◐ pt/en/es      |     ◐ packs     |        ● 50+        |       ○        |       ○        |           —           |     ● 40+      |       ○       |      ○       |            ○            |
| RTL                                  |      ● lógicas      |        ●        |          ●          |       ●        |       ●        |        ◐ (dir)        |       ●        |       ●       |      ◐       |      ● (build RTL)      |
| Tabela avançada                      |      ◐ (hook)       |   ◐ (X pago)    |          ●          |       ◐        |       ◐        |           ○           |   ◐ (hooks)    |       ●       |      ◐       |            ○            |
| Form: motor de validação/estado      |      ◐ useForm      |        ○        |          ●          |  ◐ (form lib)  |       ○        |           ○           |   ◐ (hooks)    |       ○       |  ◐ (recipe)  |            ○            |
| Date picker com range                |          ●          |      ◐ (X)      |          ●          |       ●        |       ○        |           ○           |   ● (hooks)    |       ●       |  ◐ (recipe)  |            ○            |
| Charts                               |          ●          |      ◐ (X)      | ◐ (pacote separado) |       ●        |       ○        |           ○           |       ○        |       ○       | ◐ (Recharts) |            ○            |
| Rich text editor                     |     ◐ Markdown      |        ○        |          ○          |   ● (TipTap)   |       ○        |           ○           |       ○        |       ○       |      ○       |            ○            |
| Tokens p/ Figma e Tailwind           |       ● DTCG        |   ◐ Figma kit   |          ●          |       ◐        |       ●        |           ○           |       ○        |       ◐       |  ● CSS vars  |            ○            |
| CLI / gerador de projeto             |  ● create/add/lint  |        ○        |          ○          |       ○        |       ○        |           ○           |       ○        |       ○       |    ● add     |            ○            |
| MCP / superfície p/ agentes IA       | ● registry+mcp+llms |        ○        |          ○          |       ○        |       ○        |           ○           |       ○        |       ○       |    ◐ MCP     |            ○            |
| Bundle gzip (pacote inteiro)         | **125 kB, 0 deps**  | 160 kB, 12 deps |   451 kB, 48 deps   | 200 kB, 5 deps | 323 kB, 7 deps | 74 kB, 55 deps (meta) | 277 kB, 8 deps | 72 kB, 3 deps | — (copiado)  | 38 kB (react-bootstrap) |

\* Bootstrap é framework CSS; `react-bootstrap` é o wrapper React. Contado como referência de ecossistema.

## Onde o Sonido já é bom o bastante

- **Zero dependências** (peer só React) e pacote inteiro de 125 kB gzip, menor que MUI (160), Mantine (200), AntD (451) e Chakra (323) — e com tree-shaking medido pelo próprio `npm run size`: importar só o Button custa 5,5 kB gzip de JS + 8,3 kB de CSS (base com os 10 temas). Nenhum concorrente publica esse orçamento em CI.
- **10 temas completos** com tokens DTCG estritos (`tokens.dtcg.json`), saída para Tailwind v4 e CSS por componente; ninguém do top 10 entrega os três juntos.
- **Acessibilidade verificada, não declarada**: relatório axe WCAG 2.2 AA nos 10 temas (`docs/a11y.md`), teclado medido contra Radix no comparativo anterior (50/51 comportamentos). Radix e React Aria são a referência mundial da área; o Sonido passou perto neles nos padrões medidos.
- **Blocos de tela + CLI** (`create`, `add`, `lint` de regras de UI): só o shadcn tem modelo equivalente, e o Sonido ainda publica o pacote com versionamento semântico por cima.
- **Superfície para agentes de IA**: servidor MCP, `registry.json`, `llms.txt` e lint de UI embutidos. É a frente em que o Sonido está à frente do top 10 (o shadcn tem MCP de busca de componentes; os demais, não).
- **Cobertura de componentes**: mais de 250 pastas (inclui gráficos, mídia, Pix/BCB e blocos), mais que os catálogos típicos de MUI/Mantine/AntD quando contados como pacotes inteiros; e 390 exports no barrel.

## Onde o Sonido perde (e o que fechar)

### P0 — adoção (o gap que pesa)

17 mil downloads/semana contra milhões; 1 estrela. Não é defeito de código, é de distribuição: sem site de documentação versionado em inglês, com só 40 ícones próprios, sem exemplos de integração (react-hook-form, frameworks), a curva de adoção não anda. "Bom o bastante" tecnicamente já é; em comunidade, não.

### P1 — profundidade enterprise

- **Tabela**: ordenação, seleção, cabeçalho fixo, carregando e erro estão na `DataTable`, e o `useDataTable` soma busca global, filtros por coluna e paginação. Falta virtualização embutida (o `VirtualList` é separado) e edição em célula. AntD e MUI X ganham aqui; HeroUI tem tabela completa no pacote aberto.
- **Date range**: fechado na 3.20.0. O `DateRangePicker` abre o `Calendar` em modo intervalo, com atalhos de "últimos N dias" e `min`/`max`.
- **Form**: o `useForm` guarda valores, visitados, erros e envio a partir de um schema com `safeParse` (zod ou compatível), foca o primeiro erro e não traz dependência. Ainda é plano: sem listas de campos, campos aninhados ou validação assíncrona, que o AntD tem.

### P2 — ecossistema e polimento

- **i18n**: 3 locales (pt/en/es) contra 50+ do AntD e 40+ do React Aria. O mecanismo de override parcial existe (`messages` no provider); faltam pacotes de tradução e docs.
- **Ícones**: o `SonidoIcon` traz 40 traços (desenhos do Lucide, ISC). Cobre o básico de interface, mas não é um pacote de ícones completo; os blocos ainda trazem os seus em `blocks/icons`.
- **Documentação**: Storybook é bom para o registry, mas MUI/AntD/Mantine têm docs com busca, API versionada e guias de migração. Sem isso, comparação de DX perde.
- **Mobile/SSR**: sem React Native (Tamagui). A hidratação já tem suíte própria (`src/test/ssr-hydration.test.tsx`): todos os exemplos (67 ou mais) renderizam no servidor e hidratam sem aviso.

## Veredito

Em capacidade de produto, o Sonido está no pelotão do top 10 no que importa para apps web comuns: componentes, temas/tokens, acessibilidade medida, bundle sem dependências e DX para agentes. Em profundidade enterprise ainda está um degrau atrás de AntD/MUI X (tabela sem virtualização embutida, formulário sem listas de campos), e em adoção está ordens de magnitude atrás de todos. Os dois P1 baratos do comparativo anterior (date range e paginação na tabela) já estão no pacote. O caminho mais curto para "bom o bastante" em comunidade continua sendo P0 (distribuição e docs), sem tentar vencer o AntD no terreno dele.
