<div align="center">

<a href="https://juninmd.github.io/sonido/">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset=".github/assets/banner-light.png" />
    <img src=".github/assets/banner-dark.png" alt="Sonido: design system React nos modos escuro e claro com painel de vendas, céu animado e mapa de trajeto" width="880" />
  </picture>
</a>

# Sonido

**Design system React com 8 identidades visuais, botões por tema e blocos prontos.**<br />
271 componentes no registry (164 pastas, 100% documentados) · 121 tokens × 8 temas · 0 violações WCAG 2.2 AA (1440 checks) · 47,6 kB CSS completo / 7,1 kB CSS + 4,7 kB JS só do `Button` (gzip).

[![npm](https://img.shields.io/npm/v/@juninmd/sonido?style=flat-square&color=ff3d6e&label=npm)](https://www.npmjs.com/package/@juninmd/sonido)
[![CI](https://img.shields.io/github/actions/workflow/status/juninmd/sonido/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/juninmd/sonido/actions/workflows/ci.yml)
[![Docs](https://img.shields.io/github/actions/workflow/status/juninmd/sonido/docs.yml?branch=main&style=flat-square&label=docs&color=3fe3d3)](https://juninmd.github.io/sonido/)
[![WCAG 2.2 AA](https://img.shields.io/badge/WCAG%202.2-AA-2fbf71?style=flat-square)](docs/a11y.md)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MIT](https://img.shields.io/badge/license-MIT-f5b73d?style=flat-square)](LICENSE)

<br />

<sub>**Português** · <a href="README.en.md">English</a> · <a href="https://juninmd.github.io/sonido/">Storybook ao vivo</a> · <a href="docs/componentes.md">Componentes</a> · <a href="docs/guia/temas.md">Temas</a></sub>

</div>

> **Componentes React acessíveis com identidade própria por tema e zero dependências além do React.**
> Comece um app inteiro com `npx @juninmd/sonido create` ou adicione CSS por componente sob `@layer sonido.*`.

## Por que Sonido

O escopo é direto: **UI React enxuta com tokens CSS reais**. Sem engine CSS-in-JS em runtime e sem classes utilitárias obrigatórias.

- 🎨 **8 temas com identidade distinta.** `dark`, `light`, `hueco-mundo`, `canto`, `canto-claro`, `dracula`, `glass` e `aurora` controlam superfície, raio, desfoque (`--sn-blur`) e cores de botões (`--sn-color-btn-*`).
- 🧱 **9 blocos prontos + 176 itens compatíveis com shadcn.** `sonido create` e `sonido add` copiam telas completas (`Dashboard`, `Customers`, `CheckoutPix`, `Pricing`, `Settings`, `Login`, `AppShell`, `DataTableRecipe`, `NotFound`) e primitivos `data-slot` direto para o seu projeto.
- ♿ **WCAG 2.2 AA verificado por construção.** 1440 verificações `axe-core` nos 8 temas sem violações ([relatório](docs/a11y.md)), propriedades lógicas RTL, alvos de 44 px no toque e `@media (forced-colors: active)` em alto contraste.
- 📐 **Densidade adaptativa e Tailwind v4.** Alterne `data-density="compact|comfortable|spacious"` em runtime, use `@import "@juninmd/sonido/tailwind.css"` (`@layer`, `@theme inline`, `@custom-variant`, `@utility`) e animações `@starting-style` sob `prefers-reduced-motion: no-preference`.
- 🤖 **Pronto para agentes de IA.** Servidor MCP (`sonido-mcp` com `get_tailwind_setup`, `prompts` e busca bilíngue PT/EN), `llms.txt` com guia de escolha, registry shadcn (`176` itens) e `sonido lint`.

## Tour

<table>
<tr>
<td width="50%"><img src=".github/assets/themes.png" alt="Os 8 temas do Sonido lado a lado mostrando cartões, badges e botões com cores próprias por tema" /><br/><b>8 temas com identidade própria</b> &ndash; paletas de botões, superfícies e raios específicos em <code>data-theme</code>.</td>
<td width="50%"><img src=".github/assets/gallery.png" alt="Componentes reais do Sonido: RouteMap com pistas WCAG 1.4.1, Sunburst, PixCard, TimerCard, Treemap e Badge" /><br/><b>Catálogo completo</b> &ndash; gráficos SVG, widgets brasileiros (Pix BR Code) e exibições interativas.</td>
</tr>
<tr>
<td colspan="2"><img src=".github/assets/blocks.png" alt="Quatro telas prontas do Sonido: Painel no tema dark, Preços no light, Entrar no Aurora e Checkout com Pix" /><br/><b>Telas prontas</b> &ndash; layouts responsivos testados de 320 px a 1280 px e prontos para copiar via CLI.</td>
</tr>
</table>

<sub>Capturas geradas diretamente das histórias do Storybook e de `dist/sonido.css` via `npm run screenshots`.</sub>

## Instalação

**App novo** com roteamento, provedor de idioma e blocos responsivos:

```bash
npx @juninmd/sonido create meu-app --title "Minha Loja"
cd meu-app && npm install && npm run dev
```

**Projeto React 18 ou 19 existente**:

```bash
npm install @juninmd/sonido
```

Para importar somente o CSS usado em vez do pacote completo (`@juninmd/sonido/styles.css`):

```tsx
import "@juninmd/sonido/css/base.css";
import "@juninmd/sonido/css/Button.css";
```

> [!TIP]
> Cada página do [Storybook](https://juninmd.github.io/sonido/) traz editor ao vivo com o botão **Copiar código** e os exemplos são montados nos testes do Vitest.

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

Troque de tema em runtime ou gere o tema da marca com contraste AA verificado:

```ts
import { createTheme, themeToCss } from "@juninmd/sonido/theme";

document.documentElement.dataset.theme = "aurora";
document.documentElement.dataset.density = "compact"; // "compact" | "comfortable" | "spacious"
const css = themeToCss(createTheme({ accent: "#0ea5e9", mode: "light" }), ':root[data-theme="marca"]');
```

Adicione telas ou conecte seu agente via MCP:

```bash
npx @juninmd/sonido add dashboard checkout-pix
claude mcp add sonido -- npx -y -p @juninmd/sonido sonido-mcp
```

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

- **Cascade Layers explícitas:** `scripts/build-css.mjs` e o plugin do `vite.config.ts` aplicam `@layer sonido.tokens,sonido.base,sonido.components,sonido.motion;` depois da minificação para evitar conflitos com CSS do app consumidor.
- **Botões e superfícies por tema:** nenhum botão principal recorre a cor fixa; cada um dos 8 temas define `--sn-color-btn-{primary,secondary,danger}-*` e `--sn-card-*`.
- **Densidade adaptativa, `data-slot` e alto contraste:** controles e tabelas escalam com `data-density` (`--sn-cell-py`, `--sn-cell-px`, `--sn-control-h`), expõem contratos `data-slot`, suportam `@starting-style` com movimento reduzido e `@media (forced-colors: active)`.
- **Tree-shaking real em CSS e JS:** importar um componente pelo subcaminho `./css/<Nome>.css` inclui apenas o base compartilhado e as dependências internas daquele componente.
- **Registry único como fonte da verdade:** a CLI (`cli/sonido.mjs`) e o servidor MCP (`mcp/server.mjs`) leem `dist/registry.json`, gerado a partir dos tipos TypeScript e das histórias reais.

## Desenvolvimento

Requer Node 20+ (o CI roda no Node 22).

```sh
npm ci                 # instala dependências e hooks do Husky
npm run dev            # Storybook local em http://localhost:6006
npm run check          # Biome lint, tsc --noEmit, auditoria DS e Vitest
npm run build          # Vite ESM, declarações TS, tokens DTCG/Tailwind, CSS @layer e registry
npm run size           # confere os 5 orçamentos de gzip em dist/
npm run build:docs     # build estático do Storybook em storybook-static/
npm run screenshots    # regenera as 5 capturas de .github/assets/ a partir do Storybook
```

## Contribuir

Commits seguem **Conventional Commits** (`fix:` gera patch, `feat:` gera minor e `feat!:` gera major via `semantic-release`). Consulte [CONTRIBUTING.md](CONTRIBUTING.md) e [AGENTS.md](AGENTS.md) antes de abrir pull request. Para entender a arquitetura (ou orientar um agente de IA), veja o [system design](docs/SYSTEM_DESIGN.md), o [CLAUDE.md](CLAUDE.md) e o [índice de arquitetura](docs/arquitetura/README.md).

## Documentação

| Documento                                               | Conteúdo                                                                         |
| ------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 🚀 [Começar](docs/guia/comecar.md)                      | Instalação, Vite, Next.js (`"use client"`), fontes e estilos                     |
| 🧩 [Catálogo de componentes](docs/componentes.md)       | Todos os componentes agrupados com link para o editor ao vivo                    |
| 🎨 [Temas e tokens](docs/guia/temas.md)                 | Os 8 temas, `createTheme`, exportação W3C DTCG e tokens `--sn-*`                 |
| 💨 [Tailwind CSS v4](docs/guia/tailwind.md)             | Cascade `@layer`, `@theme inline`, `@custom-variant` e `@utility`                |
| 🧱 [Telas prontas e CLI](docs/guia/cli-e-blocos.md)     | `create`, `add`, `theme`, `tokens`, `lint` e os 9 blocos                         |
| 🤖 [Sonido para IA](docs/guia/ia.md)                    | Servidor MCP (`sonido-mcp`), `llms.txt`, registry shadcn e `review_ui`           |
| 🌎 [Idiomas, RTL e Brasil](docs/guia/i18n.md)           | `SonidoProvider` (pt/en/es), propriedades lógicas RTL, CPF, CNPJ e Pix           |
| 🧪 [Qualidade e acessibilidade](docs/guia/qualidade.md) | Axe em 8 temas ([relatório](docs/a11y.md)), testes visuais e orçamento de bundle |

## Limitações conhecidas

- **React 18+ obrigatório:** `package.json` declara `react >= 18` e `react-dom >= 18` como `peerDependencies`; não há adaptadores para Vue, Svelte ou Web Components nativos.
- **Tokens estáticos em CSS:** personalizações dinâmicas usam variáveis CSS (`--sn-*`) ou `createTheme` + `themeToCss`, sem runtime de CSS-in-JS.
- **Regressão visual vinculada ao Linux no CI:** os snapshots em `visual/__screenshots__/` são gerados no container oficial do Playwright no GitHub Actions (`[visual:update]`), devido às diferenças de rasterização de fontes entre Windows/macOS e Linux.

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
