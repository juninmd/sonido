<div align="center">

<a href="https://juninmd.github.io/sonido/">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/assets/banner-light.png" />
    <img src=".github/assets/banner-dark.png" alt="Sonido: design system React nos modos escuro e claro com painel de vendas, céu animado e mapa de trajeto" width="920" />
  </picture>
</a>

# Sonido

**O design system React brasileiro: 240+ componentes, 10 temas com identidade própria e zero dependências.**

[Documentação](https://juninmd.github.io/sonido/) · [Componentes](docs/componentes.md) · [Temas](docs/guia/temas.md) · [Para IA](docs/guia/ia.md) · [Comparativo com o top 10](docs/comparativo-concorrentes.md)

<br />

<table>
<tr>
<td align="center" width="25%"><b><font size="5">370</font></b><br /><sub>componentes no registry</sub></td>
<td align="center" width="25%"><b><font size="5">10</font></b><br /><sub>temas completos</sub></td>
<td align="center" width="25%"><b><font size="5">0</font></b><br /><sub>dependências de runtime</sub></td>
<td align="center" width="25%"><b><font size="5">7,3 kB</font></b><br /><sub>gzip só o Button (JS)</sub></td>
</tr>
</table>

[![npm](https://img.shields.io/npm/v/@juninmd/sonido?style=flat-square&color=4766ca&label=npm)](https://www.npmjs.com/package/@juninmd/sonido)
[![Downloads](https://img.shields.io/npm/dm/@juninmd/sonido?style=flat-square&color=3fe3d3&label=downloads/m%C3%AAs)](https://www.npmjs.com/package/@juninmd/sonido)
[![Bundle](https://img.shields.io/bundlephobia/minzip/@juninmd/sonido?style=flat-square&color=f5b73d&label=bundle)](https://bundlephobia.com/package/@juninmd/sonido)
[![CI](https://img.shields.io/github/actions/workflow/status/juninmd/sonido/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/juninmd/sonido/actions/workflows/ci.yml)
[![WCAG 2.2 AA](https://img.shields.io/badge/WCAG%202.2-AA-2fbf71?style=flat-square)](docs/a11y.md)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MIT](https://img.shields.io/badge/license-MIT-f5b73d?style=flat-square)](LICENSE)

<sub><b>Português</b> · <a href="README.en.md">English</a> · React 19 · pt-BR / en / es · RTL · 1729 testes em CI</sub>

</div>

> Comece um app inteiro com `npx @juninmd/sonido create`, copie telas prontas com `add` ou importe só o CSS do componente que usar — sob `@layer sonido.*`, sem CSS-in-JS em runtime.

---

## Por que Sonido

<table>
<tr><td width="50%">

🎨 **10 temas de verdade, não só dark/light**
`dark`, `light`, `hueco-mundo`, `canto`, `canto-claro`, `dracula`, `glass`, `aurora`, `papel` e `papel-escuro` trocam paleta, desfoque e cores de botão. Tokens `--sn-*` em oklch, exportados em DTCG estrito, Tailwind v4 e Figma-ready.

</td><td width="50%">

🧱 **Telas prontas para copiar**
10 blocos completos (`Dashboard`, `CheckoutPix`, `Pricing`, `Login`, `AppShell`, …) e 267 itens compatíveis com o formato shadcn, via CLI. Responsivo de 320px a 1280px, testado em CI.

</td></tr>
<tr><td width="50%">

♿ **WCAG 2.2 AA verificado por construção**
Axe nos 10 temas com **0 violações** ([relatório](docs/a11y.md)), alvos de 40–44px, foco visível, `forced-colors`, movimento reduzido, RTL por propriedades lógicas e 1729 testes incluindo teclado nos padrões APG.

</td><td width="50%">

🤖 **Feito para agentes de IA**
Servidor MCP (`sonido-mcp`), `registry.json`, `llms.txt` e `sonido lint` com as regras de UI do DS. Um agente monta tela com a API real do pacote — sem inventar prop.

</td></tr>
<tr><td width="50%">

📦 **240+ componentes, bundle com orçamento**
Formulários, tabelas, gráficos SVG, mídia, dados e widgets brasileiros (Pix BR Code, CPF, CNPJ, BRL). O tamanho é travado em CI: 68,6 kB gzip de CSS total, 8,2 kB só para o Button — e **zero dependências** além do React.

</td><td width="50%">

🌎 **Brasil e mundo**
Textos internos pt/en/es via `SonidoProvider`, formatação `Intl` no locale do provider (pt-BR por padrão), densidade `compact|comfortable|spacious` em runtime e Tailwind v4 opcional (`@theme inline`, `@utility`, `@custom-variant`).

</td></tr>
</table>

---

## Tour

<p align="center">
  <img src=".github/assets/novidades.png" alt="Nove componentes do Sonido no tema glass: vidro líquido, candlestick, Sankey, Kanban, funil, plano de tarefas, Gantt, pedido de permissão e histórico de disponibilidade" width="920" />
</p>

**Novos na versão 4.** `DiffViewer`, `InlineEdit`, `ErrorSummary`, `ArtifactCard`, `Shortcut` com `useHotkey` e `RelativeTime`.

<p align="center">
  <img src=".github/assets/novos.png" alt="Seis componentes novos do Sonido no tema Grafite: diff de código, edição no lugar, resumo de erros de formulário, cartões de artefato, atalhos de teclado e datas relativas" width="920" />
</p>

**Vidro, dados e assistente.** `LiquidGlass`, gráficos financeiros e de fluxo, Kanban e peças de chat com IA, no tema `glass`. O vidro fica opaco quando o sistema pede menos transparência.

<table>
<tr>
<td width="50%"><img src=".github/assets/themes.png" alt="Os 10 temas do Sonido lado a lado mostrando cartões, badges e botões com a cor de ação de cada tema" /><br/><b>10 temas com identidade própria</b> &ndash; superfícies neutras, botões de canto firme e cor de ação próprios em <code>data-theme</code>; os raios são comuns aos 10.</td>
<td width="50%"><img src=".github/assets/gallery.png" alt="Componentes reais do Sonido: RouteMap com pistas WCAG 1.4.1, Sunburst, PixCard, TimerCard, Treemap e Badge" /><br/><b>Catálogo completo</b> &ndash; gráficos SVG, widgets brasileiros (Pix BR Code) e exibições interativas.</td>
</tr>
<tr>
<td colspan="2"><img src=".github/assets/blocks.png" alt="Quatro telas prontas do Sonido: Painel no tema dark, Preços no light, Entrar no Aurora e Checkout com Pix" /><br/><b>Telas prontas</b> &ndash; layouts responsivos testados de 320 px a 1280 px e prontos para copiar via CLI.</td>
</tr>
</table>

<sub>Capturas geradas diretamente das histórias do Storybook e de <code>dist/sonido.css</code> via <code>npm run screenshots</code>.</sub>

---

## Instalação

<table>
<tr><th width="50%">App novo, ponta a ponta</th><th width="50%">Projeto React 19 existente</th></tr>
<tr><td>

```bash
npx @juninmd/sonido create meu-app --title "Minha Loja"
cd meu-app && npm install && npm run dev
```

Roteamento, provedor de idioma, temas e blocos entram prontos.

</td><td>

```bash
npm install @juninmd/sonido
```

E importe só o CSS que usar, se preferir ao pacote completo:

```tsx
import "@juninmd/sonido/css/base.css";
import "@juninmd/sonido/css/Button.css";
```

</td></tr>
</table>

> [!TIP]
> Cada página da [documentação](https://juninmd.github.io/sonido/componentes/) e do [Storybook](https://juninmd.github.io/sonido/storybook/) traz editor ao vivo com o botão **Copiar código** — e os exemplos são montados nos testes do Vitest, então exemplo na doc é exemplo que compila.

## Uso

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

Troque tema e densidade em runtime, ou gere o tema da sua marca com contraste AA verificado e veja-o aplicado nas páginas da documentação:

```ts
import { createTheme, themeToCss } from "@juninmd/sonido/theme";

document.documentElement.dataset.theme = "aurora";
document.documentElement.dataset.density = "compact"; // "compact" | "comfortable" | "spacious"
const css = themeToCss(createTheme({ accent: "#0ea5e9", mode: "light" }), ':root[data-theme="marca"]');
```

---

## Temas

Cada tema é uma identidade completa — superfície, blur, sombras e paleta de botões próprios (raios comuns) (`--sn-color-btn-*`), todos em oklch:

| Tema               | `data-theme`   | Clima                                |
| ------------------ | -------------- | ------------------------------------ |
| Grafite _(padrão)_ | `dark`         | Carvão neutro, ação em branco        |
| Alvorada           | `light`        | Porcelana clara e nítida             |
| Hueco Mundo        | `hueco-mundo`  | Noir arquitetônico, cantos cortantes |
| Canto              | `canto`        | Escuro esverdeado de widget          |
| Canto claro        | `canto-claro`  | Versão luminosa do Canto             |
| Drácula            | `dracula`      | Roxo de editor de código             |
| Glass              | `glass`        | Vidro fosco translúcido              |
| Aurora             | `aurora`       | Gradientes vivos sobre o escuro      |
| Papel              | `papel`        | Editorial claro em papel e terracota |
| Papel Escuro       | `papel-escuro` | Editorial noturno em carvão quente   |

E `data-theme="auto"` segue o `prefers-color-scheme` do sistema só com CSS, sem JS e sem flash.

---

## Para agentes de IA

O Sonido foi desenhado para ser usado por agentes sem adivinhação:

```bash
# CLI do pacote
npx @juninmd/sonido add dashboard checkout-pix
npx @juninmd/sonido lint src blocks

# Servidor MCP (tools: get_component, get_tokens, search_components, review_ui…)
claude mcp add sonido -- npx -y -p @juninmd/sonido sonido-mcp
```

O `registry.json` (370 componentes, 105 utilitários, 10 blocos, 10 temas, tokens) é a fonte única da CLI, do MCP e do `llms.txt` — gerado dos tipos TypeScript e das histórias reais. Detalhes em [Sonido para IA](docs/guia/ia.md).

---

## Como funciona

```mermaid
flowchart LR
  Tokens["src/tokens/tokens.css"] --> CSS["scripts/build-css.mjs"]
  Comps["src/components/"] --> CSS
  CSS --> Layers["dist/sonido.css & dist/css/*.css (@layer)"]
  Comps --> Reg["scripts/build-registry.mjs"]
  Blocks["blocks/"] --> CLI["cli/sonido.mjs"]
  Reg --> CLI
  Reg --> MCP["mcp/server.mjs"]
```

- **Cascade layers explícitas:** `@layer sonido.tokens,sonido.base,sonido.components,sonido.motion` depois da minificação — o CSS do DS perde para o do seu app do jeito certo.
- **Botões e superfícies por tema:** nenhum botão principal usa cor fixa; cada tema define `--sn-color-btn-{primary,secondary,danger}-*` e `--sn-card-*`.
- **Contrato `data-slot`:** toda peça expõe `data-slot` e repassa `...rest`, no mesmo espírito do ecossistema shadcn/Radix — sem dependência deles.
- **Tree-shaking real, nos dois lados:** `./css/<Nome>.css` traz só a base compartilhada e as dependências internas do componente; o JS é ESM único e sacode no bundler (medido em CI).
- **Densidade em runtime:** `data-density` escala controles e células via tokens (`--sn-control-h`, `--sn-cell-*`), sem rebuild.

---

## Desenvolvimento

Requer Node 20+ (o CI roda no Node 22).

| Comando                                            | O que faz                                                                      |
| -------------------------------------------------- | ------------------------------------------------------------------------------ |
| `npm run dev`                                      | Storybook local em http://localhost:6006 (editor ao vivo)                      |
| `npm run check`                                    | Biome + tipos + auditoria do DS + Vitest (o que o CI valida)                   |
| `npm run build`                                    | Pacote ESM + declarações TS + tokens DTCG/Tailwind + CSS em camadas + registry |
| `npm run size`                                     | Confere os 5 orçamentos de gzip em `dist/`                                     |
| `npm run build:docs`                               | Storybook estático (publicado no GitHub Pages)                                 |
| `npm run screenshots`                              | Regenera as capturas de `.github/assets/`                                      |
| `npm run test:layout` / `test:visual` / `test:app` | Layout 320–1280px, regressão visual e E2E do app gerado pela CLI               |

## Documentação

| Documento                                                       | Conteúdo                                                                                    |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 🚀 [Começar](docs/guia/comecar.md)                              | Instalação, Vite, Next.js (`"use client"`), fontes e estilos                                |
| 🧩 [Catálogo de componentes](docs/componentes.md)               | Todos os componentes agrupados, com link para o editor ao vivo                              |
| 🎨 [Temas e tokens](docs/guia/temas.md)                         | Os 10 temas, `createTheme`, exportação W3C DTCG e tokens `--sn-*`                           |
| 💨 [Tailwind CSS v4](docs/guia/tailwind.md)                     | Cascade `@layer`, `@theme inline`, `@custom-variant` e `@utility`                           |
| 🧱 [Telas prontas e CLI](docs/guia/cli-e-blocos.md)             | `create`, `add`, `theme`, `tokens`, `lint` e os 10 blocos                                   |
| 🤖 [Sonido para IA](docs/guia/ia.md)                            | Servidor MCP (`sonido-mcp`), `llms.txt`, registry shadcn e `review_ui`                      |
| 🌎 [Idiomas, RTL e Brasil](docs/guia/i18n.md)                   | `SonidoProvider` (pt/en/es), propriedades lógicas RTL, CPF, CNPJ e Pix                      |
| 🧪 [Qualidade e acessibilidade](docs/guia/qualidade.md)         | Axe em 10 temas ([relatório](docs/a11y.md)), testes visuais e orçamento de bundle           |
| ⚖️ [Comparativo com o top 10](docs/comparativo-concorrentes.md) | Sonido × MUI, AntD, Mantine, Chakra, Radix, React Aria, HeroUI, shadcn e Bootstrap — medido |
| 🧭 [Comparativo com o shadcn/ui](docs/comparativo-shadcn.md)    | Teclado/foco medidos nos dois lados (50/51 × 46/51)                                         |

## Contribuir

Commits seguem **Conventional Commits** (`fix:` gera patch, `feat:` gera minor e `feat!:` gera major via `semantic-release`). Consulte [CONTRIBUTING.md](CONTRIBUTING.md) e [AGENTS.md](AGENTS.md) antes de abrir pull request. Para entender a arquitetura (ou orientar um agente de IA), veja o [system design](docs/SYSTEM_DESIGN.md), o [CLAUDE.md](CLAUDE.md) e o [índice de arquitetura](docs/arquitetura/README.md).

## Limitações conhecidas

- **React 19+ obrigatório:** `package.json` declara `react >= 19` e `react-dom >= 19` como `peerDependencies`; não há adaptadores para Vue, Svelte ou Web Components nativos.
- **Tokens estáticos em CSS:** personalizações dinâmicas usam variáveis CSS (`--sn-*`) ou `createTheme` + `themeToCss`, sem runtime de CSS-in-JS.
- **Regressão visual vinculada ao Linux no CI:** os snapshots em `visual/__screenshots__/` são gerados no container oficial do Playwright no GitHub Actions (`visual-update.yml`), devido às diferenças de rasterização de fontes entre Windows/macOS e Linux.

## Inspirações

Pesquisa de ecossistema realizada em **dezembro de 2026**:

| Projeto                                                               | O que adotamos                                                                                                                      |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| [shadcn/ui](https://ui.shadcn.com/) & [Base UI](https://base-ui.com/) | Distribuição de código-fonte dos blocos no projeto via CLI (`sonido add`), propriedade total sobre o código copiado e registry JSON |
| [Radix Themes](https://www.radix-ui.com/themes)                       | Escala semântica de tons e contraste automático sobre superfícies claras e escuras                                                  |
| [Mantine](https://mantine.dev/)                                       | Ergonomia de formulários completos, máscaras, datas e feedback consistente de estados                                               |
| [Chakra UI v3](https://chakra-ui.com/)                                | Primitivas compostas com tokens de densidade, espaçamento uniforme e foco acessível                                                 |
| [React Aria](https://react-spectrum.adobe.com/react-aria/)            | Padrões rígidos de teclado, leitores de tela e alvos táteis (`--sn-control-h` / `--sn-hit`)                                         |
| [Vercel Geist](https://vercel.com/geist)                              | Hierarquia tipográfica objetiva, números tabulares em métricas e bordas nítidas                                                     |

## Licença

[MIT](LICENSE) © juninmd

<div align="center"><sub>Feito para aplicações React acessíveis, temas reais em CSS e fluxos completos no Brasil e fora dele.</sub></div>
