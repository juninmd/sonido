<div align="center">

<a href="https://juninmd.github.io/sonido/">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/assets/banner-light.png" />
    <img src=".github/assets/banner-dark.png" alt="Sonido: design system React. Painel com céu animado do clima, indicadores, gráfico de área, calendário, player e chamadas, todos componentes reais da biblioteca" width="100%" />
  </picture>
</a>

<h3>O design system React com personalidade.</h3>

Mais de 110 componentes acessíveis, 8 temas que trocam com um atributo, telas prontas,<br />
uma CLI que cria o app inteiro e um servidor MCP para o seu agente de IA escrever código certo.

<br />

[![npm](https://img.shields.io/npm/v/@juninmd/sonido?style=flat-square&color=ff3d6e&label=npm)](https://www.npmjs.com/package/@juninmd/sonido)
[![Downloads](https://img.shields.io/npm/dm/@juninmd/sonido?style=flat-square&color=7c5cff&label=downloads)](https://www.npmjs.com/package/@juninmd/sonido)
[![CI](https://img.shields.io/github/actions/workflow/status/juninmd/sonido/ci.yml?style=flat-square&label=CI)](https://github.com/juninmd/sonido/actions/workflows/ci.yml)
[![Docs](https://img.shields.io/github/actions/workflow/status/juninmd/sonido/docs.yml?style=flat-square&label=docs&color=3fe3d3)](https://juninmd.github.io/sonido/)
[![TypeScript](https://img.shields.io/badge/TypeScript-tipos%20inclusos-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![WCAG 2.1 AA](https://img.shields.io/badge/WCAG%202.1-AA-2fbf71?style=flat-square)](docs/a11y.md)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-f5b73d?style=flat-square)](LICENSE)

**[Documentação](https://juninmd.github.io/sonido/)** &nbsp;·&nbsp;
**[Começar](#começar-em-1-minuto)** &nbsp;·&nbsp;
**[Componentes](docs/componentes.md)** &nbsp;·&nbsp;
**[Temas](#8-temas-um-atributo)** &nbsp;·&nbsp;
**[Guias](docs/README.md)** &nbsp;·&nbsp;
**[Contribuir](CONTRIBUTING.md)** &nbsp;·&nbsp;
**[English](README.en.md)**

</div>

<br />

## Por que Sonido

<table>
  <tr>
    <td width="33%" valign="top">
      <h4>🧩 110+ componentes</h4>
      Do botão ao céu animado do clima, passando por DataTable, DatePicker, Combobox, gráficos, TreeView e lista virtual. Tudo tipado, com teclado e ARIA.
    </td>
    <td width="33%" valign="top">
      <h4>🎨 8 temas + o seu</h4>
      <code>data-theme="aurora"</code> e pronto. Gere o tema da sua marca a partir de uma cor, com contraste AA garantido.
    </td>
    <td width="33%" valign="top">
      <h4>♿ Acessível de verdade</h4>
      Auditado com axe em todos os exemplos nos 8 temas: <a href="docs/a11y.md">0 violações</a>. Foco visível, alvos de 44px no toque.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h4>🧱 Telas prontas e CLI</h4>
      <code>npx @juninmd/sonido create</code> monta um app responsivo com painel, clientes, checkout, preços e login. O código é seu.
    </td>
    <td valign="top">
      <h4>🤖 Feito para IA</h4>
      Servidor MCP, <code>llms.txt</code> e registry compatível com o shadcn: o agente consulta as props reais em vez de inventar.
    </td>
    <td valign="top">
      <h4>✨ Movimento com motivo</h4>
      Mola tátil, confete, cenas em canvas. Tudo respeita <code>prefers-reduced-motion</code> e os tokens de duração zeram sozinhos.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <h4>📦 Leve</h4>
      Só o React como dependência. ESM, tree-shaking, CSS em um arquivo e <code>"use client"</code> para o Next.js. Importar só o <code>Button</code> custa 2 kB.
    </td>
    <td valign="top">
      <h4>🌎 Global, Brasil primeiro</h4>
      Textos internos em pt, en e es, RTL com propriedades lógicas, máscaras de CPF, CNPJ e CEP e Pix copia e cola com CRC16.
    </td>
    <td valign="top">
      <h4>🎛️ Figma e Tailwind</h4>
      Tokens no formato W3C DTCG para o Tokens Studio e um <code>@theme</code> do Tailwind v4 que acompanha o tema ativo.
    </td>
  </tr>
</table>

## Começar em 1 minuto

**App novo**, com casca responsiva, rotas e telas prontas:

```bash
npx @juninmd/sonido create meu-app --title "Minha Loja"
cd meu-app && npm install && npm run dev
```

**Em um projeto que já existe** (React 18 ou 19):

```bash
npm install @juninmd/sonido
```

```tsx
import { Button, Card, CardTitle, ProgressBar, burst } from "@juninmd/sonido";
import "@juninmd/sonido/styles.css";

export function Licao() {
  return (
    <Card>
      <CardTitle>Lição 12</CardTitle>
      <ProgressBar value={0.6} label="Meta do dia" />
      <Button press onClick={(e) => burst(e.currentTarget)}>
        Concluir lição
      </Button>
    </Card>
  );
}
```

**CSS só do que você usa.** O `styles.css` traz os 128 componentes (~37 kB gzip). Para carregar menos, importe a base e cada componente; o arquivo do componente já inclui o que ele usa por dentro (o `PosterCard` leva o `Artwork`, o `Dialog` leva o `Button`):

```tsx
import "@juninmd/sonido/css/base.css"; // tokens, temas, foco e motion
import "@juninmd/sonido/css/Button.css";
import "@juninmd/sonido/css/Card.css";
```

Coloque `class="sn-body"` no `<body>` para herdar fonte, cor e fundo do tema. O passo a passo para Vite e Next.js está em [Começar](docs/guia/comecar.md).

> [!TIP]
> Cada página da [documentação](https://juninmd.github.io/sonido/) tem um editor ao vivo: mude o código, veja o resultado e clique em **Copiar código** para levar o exemplo com os imports.

## Vitrine

<img src=".github/assets/gallery.png" alt="Componentes do Sonido: AlertCard com cenas animadas, Sunburst, Duel, TimerCard, ThinkingBubble, PixCard, Treemap e Heatmap" width="100%" />

Veja o [catálogo completo](docs/componentes.md), organizado como a barra lateral da documentação:

| Grupo           | Destaques                                                                                     |
| --------------- | --------------------------------------------------------------------------------------------- |
| **Layout**      | `Container` · `Grid` · `Section` · `Stack` · `Text`                                           |
| **Formulários** | `Form` (zod) · `Combobox` · `DatePicker` · `MaskedField` · `FileUpload` · `Slider` · `Switch` |
| **Dados**       | `DataTable` · `AreaChart` · `DonutChart` · `BarChart` · `Treemap` · `Heatmap` · `VirtualList` |
| **Navegação**   | `Sidebar` · `CommandPalette` (Ctrl+K) · `Tabs` · `Stepper` · `TreeView` · `Dock`              |
| **Superfícies** | `Card` · `Dialog` · `Drawer` · `Popover` · `Carousel` · `Lightbox` · `Accordion`              |
| **Feedback**    | `Toast` empilhado · `Alert` · `DataState` · `Skeleton` · `EmptyState` · `SaveIndicator`       |
| **Mídia**       | `MediaControls` · `Lyrics` · `Captions` · `AudioClipPlayer`                                   |
| **Widgets**     | `WeatherSky` · `AlertCard` · `CallCard` · `TimerCard` · `PlayerCard` · `PixCard`              |
| **Assistente**  | `ThinkingBubble` · `SpeechBubble` · `PresenceOrb` · `RadialMenu` · `EmojiBurst`               |

## 8 temas, um atributo

<img src=".github/assets/themes.png" alt="O mesmo card nos 8 temas: Brasa, Alvorada, Hueco Mundo, Canto, Orvalho, Drácula, Glass e Aurora" width="100%" />

```ts
document.documentElement.dataset.theme = "aurora";
```

Todos os valores visuais saem de tokens `--sn-*` (cor, raio, espaço, sombra, duração), também disponíveis em JS (`@juninmd/sonido/tokens`). Para a sua marca:

```ts
import { createTheme, themeToCss } from "@juninmd/sonido/theme";

const css = themeToCss(createTheme({ accent: "#0ea5e9", mode: "light" }), ':root[data-theme="marca"]');
```

Mais em [Temas e tokens](docs/guia/temas.md): `ThemeSwitcher`, `ThemeEditor`, seguir o claro/escuro do sistema, Figma e Tailwind.

## Telas prontas

<img src=".github/assets/blocks.png" alt="Telas prontas do Sonido: painel de vendas no desktop e no celular, clientes, checkout com Pix, preços no tema claro, login no tema Aurora e configurações" width="100%" />

```bash
npx @juninmd/sonido add dashboard login checkout-pix   # copia as telas para src/blocks
npx @juninmd/sonido add button dialog                  # ou só os componentes, com as dependências
```

`dashboard`, `customers`, `checkout-pix`, `pricing`, `settings`, `login`, `not-found`, `data-table-recipe` e `app-shell`. Cada tela passa pelo axe nos 8 temas e é testada de 320px a 1920px. Detalhes em [Telas prontas e CLI](docs/guia/cli-e-blocos.md).

## Feito para agentes de IA

```bash
claude mcp add sonido -- npx -y -p @juninmd/sonido sonido-mcp
```

O servidor MCP entrega ao agente o catálogo real: props com tipos, exemplos testados, tokens dos 8 temas e telas prontas. Ele também revisa o TSX gerado (`validate_usage`, `review_ui`) antes de você ver. Funciona no Claude Code, Claude Desktop, Cursor e VS Code. Veja [Sonido para IA](docs/guia/ia.md) para `llms.txt`, o registry do shadcn e o `sonido lint`.

## Documentação

| Guia                                                      | Para quê                                                            |
| --------------------------------------------------------- | ------------------------------------------------------------------- |
| [Começar](docs/guia/comecar.md)                           | Instalação, Vite, Next.js, fontes e o primeiro componente           |
| [Componentes](docs/componentes.md)                        | Catálogo completo com link para o exemplo ao vivo de cada um        |
| [Temas e tokens](docs/guia/temas.md)                      | Os 8 temas, tokens, tema da marca, Figma e Tailwind                 |
| [Telas prontas e CLI](docs/guia/cli-e-blocos.md)          | `create`, `add`, `theme`, `tokens`, `lint` e os blocos              |
| [Sonido para IA](docs/guia/ia.md)                         | Servidor MCP, `llms.txt`, registry do shadcn e regras de UI         |
| [Idiomas, RTL e Brasil](docs/guia/i18n.md)                | `SonidoProvider`, pt/en/es, RTL, CPF, CNPJ e Pix                    |
| [Qualidade](docs/guia/qualidade.md)                       | Acessibilidade, regressão visual, testes de ponta a ponta e tamanho |
| [Documentação ao vivo](https://juninmd.github.io/sonido/) | Storybook com editor em cada exemplo                                |

## Qualidade que dá para conferir

- **Acessibilidade:** [relatório axe](docs/a11y.md) com todos os exemplos nos 8 temas.
- **Exemplos testados:** os testes montam todos os exemplos da documentação, então o código que você copia funciona.
- **Regressão visual:** capturas de cada componente comparadas com Playwright em todo PR.
- **App de ponta a ponta:** a cada PR o CI cria um app com `sonido create` e testa as rotas em 12 larguras e 7 aparelhos.
- **Orçamento de tamanho:** `npm run size` falha o CI se o gzip passar do limite.
- **Versões semânticas:** [CHANGELOG](CHANGELOG.md) gerado a cada release pelo semantic-release.

## Contribuir

Contribuições são bem-vindas: bugs, componentes, temas, traduções ou documentação. Leia o [guia de contribuição](CONTRIBUTING.md) para preparar o ambiente, seguir as convenções e abrir o PR. Encontrou um problema? [Abra uma issue](https://github.com/juninmd/sonido/issues/new/choose).

```bash
git clone https://github.com/juninmd/sonido && cd sonido
npm install
npm run dev     # Storybook em http://localhost:6006
npm run check   # lint, tipos, auditoria do design system e testes
```

## Origem

O Sonido junta o melhor dos apps do juninmd: games-gallery, nerd-watch, canto-widget, pobre-lingo, mika, ai-session-monitor, faxina, fast-news, franca-segura, eleicoes-radar e treta-aovivo. Cada componente nasceu resolvendo um problema real em um desses apps antes de virar biblioteca.

## Licença

[MIT](LICENSE) © juninmd
