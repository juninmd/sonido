<div align="center">

<img src=".github/assets/hero.png" alt="Componentes do Sonido: céu animado do clima, alertas com cena, duelo de placar e balão de pensamento" width="100%" />

# Sonido

**O design system dos apps do juninmd, em React.**
Escuro por padrão, vidro sobre um fundo atmosférico, cor com função e movimento que responde ao toque.

[![npm](https://img.shields.io/npm/v/@juninmd/sonido?color=ff3d6e&label=npm)](https://www.npmjs.com/package/@juninmd/sonido)
[![CI](https://github.com/juninmd/sonido/actions/workflows/ci.yml/badge.svg)](https://github.com/juninmd/sonido/actions/workflows/ci.yml)
[![Docs](https://img.shields.io/badge/docs-ao%20vivo-7c5cff)](https://juninmd.github.io/sonido/)
[![semantic-release](https://img.shields.io/badge/semantic--release-conventional-3fe3d3)](https://github.com/semantic-release/semantic-release)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-f5b73d)](LICENSE)

[**Documentação ao vivo**](https://juninmd.github.io/sonido/) · [English](README.en.md) · [Começar](#começar) · [Componentes](#componentes) · [Temas](#temas) · [Contribuir](#contribuir)

</div>

---

## Por que Sonido

|                             |                                                                                                   |
| --------------------------- | ------------------------------------------------------------------------------------------------- |
| 🧩 **97 componentes**       | De botão a céu animado do clima, todos com tipos, teclado e ARIA.                                 |
| 🎨 **8 temas**              | Troque com um atributo: `data-theme="hueco-mundo"`. Tokens `--sn-*` em CSS e em JS.               |
| ✨ **Movimento com motivo** | Mola tátil, confete, cenas em canvas. Tudo desliga com `prefers-reduced-motion`.                  |
| ♿ **Acessível**            | Contraste AA nos 8 temas, auditado com axe. Alvos de 44px e foco visível.                         |
| 🧪 **Teste ao vivo**        | Cada página da documentação tem um editor: mude o código, veja o resultado, copie com os imports. |
| 📦 **Leve**                 | Sem dependências além do React. ESM, tree-shakeable, CSS em um arquivo. Pronto para Next (RSC).   |
| 🤖 **Feito para IA**        | Servidor MCP, `llms.txt` e registry compatível com o shadcn: o agente gera código Sonido certo.   |
| 🌎 **Brasil primeiro**      | Máscaras e validação de CPF, CNPJ, CEP e telefone, Pix copia e cola. i18n (pt, en, es) e RTL.     |
| 🧱 **Telas prontas**        | Painel, login, checkout com Pix e configurações: `npx @juninmd/sonido add dashboard`.             |
| 🎛️ **Figma e Tailwind**     | Tokens no formato W3C DTCG (Tokens Studio) e um `@theme` do Tailwind v4 que segue o tema ativo.   |

## Começar

**App novo do zero** (Vite, React, TypeScript, rotas e casca responsiva):

```bash
npx @juninmd/sonido create meu-app --title "Minha Loja"
cd meu-app && npm install && npm run dev
```

Sai pronto: barra lateral que vira gaveta no celular e no tablet em pé e fica só com ícones no tablet deitado, rotas (`/`, `/clientes`, `/checkout`, `/precos`, `/configuracoes`, `/entrar` e 404), telas copiadas para `src/blocks` (o código é seu) e o `AGENTS.md` com as regras de UI. O CI cria esse app a cada PR e o testa em 12 larguras, de 320px a 1920px, em 7 celulares e tablets e redimensionando a janela.

**Em um app que já existe:**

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

Coloque `class="sn-body"` no `<body>` para herdar fonte, cor e fundo do tema.

> 💡 Não sabe qual componente usar? Abra a [documentação](https://juninmd.github.io/sonido/), edite o exemplo e clique em **Copiar código**.

## Telas prontas e CLI

<img src=".github/assets/blocks.png" alt="Os quatro blocos do Sonido: painel de vendas, login, checkout com Pix e configurações, em temas diferentes e no celular" width="100%" />

```bash
npx @juninmd/sonido create meu-app          # app completo do zero: casca responsiva, rotas e telas
npx @juninmd/sonido add app-shell           # só a casca: barra lateral, gaveta no celular, barra do topo
npx @juninmd/sonido init --theme auto     # cria src/sonido.tsx e components.json; auto segue o claro/escuro do sistema
npx @juninmd/sonido add dashboard login   # copia as telas para src/blocks: o código vira seu
npx @juninmd/sonido add button dialog     # copia componentes (e dependências) para components/ui
npx @juninmd/sonido theme "#0ea5e9"       # tema da sua marca com contraste AA
npx @juninmd/sonido tokens --format tailwind --out src/sonido-tailwind.css
npx @juninmd/sonido lint src              # confere a UI: espaço, texto, alvos, enfeites, overflow
```

| Bloco               | O que tem                                                                          |
| ------------------- | ---------------------------------------------------------------------------------- |
| `dashboard`         | Navegação lateral, indicadores, receita por dia, tendência e últimos pedidos       |
| `login`             | Validação no envio, lembrar de mim, esqueci a senha e carregamento no botão        |
| `checkout-pix`      | 3 passos: nome e CPF validado, cobrança Pix (BR Code com CRC16) e confirmação      |
| `settings`          | Perfil, notificações, aparência com os 8 temas e exclusão de conta com confirmação |
| `customers`         | Busca sem acento, filtro por plano, tabela ordenável, paginação e estado vazio     |
| `pricing`           | Planos com ciclo mensal ou anual, desconto e plano em destaque                     |
| `not-found`         | Página 404 com o endereço procurado e dois caminhos de volta                       |
| `data-table-recipe` | Busca, filtros, colunas visíveis, seleção em lote e paginação com `useDataTable`   |

O `components.json` define onde os componentes copiados ficam (`aliases`), o prefixo das classes (`prefix`) e se o código sai em TypeScript (`tsx`).

Os blocos só usam componentes e tokens do Sonido, então seguem o tema, o idioma e o RTL. Também saem no registry do shadcn (`npx shadcn add https://juninmd.github.io/sonido/r/block-dashboard.json`) e no MCP (`get_block`). Cada um passa pelo axe nos 8 temas e tem [captura no desktop e no celular](docs/blocos.md).

## Figma e Tailwind

- **Figma:** `@juninmd/sonido/tokens.json` está no formato W3C DTCG, com um conjunto por tema. Importe no Tokens Studio ou converta com o Style Dictionary.
- **Tailwind v4:** `@import "@juninmd/sonido/tailwind.css";` depois do `tailwindcss` libera `bg-sn-surface`, `text-sn-text-dim`, `rounded-sn`, `shadow-sn-card` e `font-sn-display`. As classes apontam para as variáveis `--sn-*`, então trocam junto com o `data-theme`.

## Componentes

| Grupo           | Componentes                                                                                                                                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Layout**      | Container, Grid, Section, Stack, Text                                                                                                                                                                              |
| **Ações**       | Button, ConfirmButton, Tray                                                                                                                                                                                        |
| **Formulários** | Calendar, Checkbox, Combobox, DatePicker, FileUpload, FilterChips, MaskedField, NumberInput, OmniSearch, RadioGroup, Rating, SearchField, Select, Slider, Switch, TextField, ToggleCard                            |
| **Exibição**    | Avatar, Badge, Kbd, Tooltip                                                                                                                                                                                        |
| **Feedback**    | Alert, DataState, EmptyState, LiveBadge, SaveIndicator, ScanProgress, ScrollProgress, Skeleton, Spinner, Stamp, Toast                                                                                              |
| **Superfícies** | Accordion, AmbientBackdrop, Artwork, Bento, Card, Carousel, Dialog (modal e drawer), Hero, Lightbox (e ImageGallery), PageHeader, SourceStack, Popover                                                             |
| **Navegação**   | Breadcrumb, CommandPalette, Dock, Menu, NavRail, Pagination, Stepper, SubTabs, Tabs, TreeView                                                                                                                      |
| **Dados**       | BatteryMeter, BarChart, CountUp, DataTable, Duel, ForceGraph, Heatmap, MeterCard, Odometer, ProgressBar, ProgressRing, RadialClock, Sparkline, Stat, StatTile, Sunburst, Timeline, Treemap, VirtualList, WordWheel |
| **Widgets**     | ActivityCard, AgendaRail, AlertCard, CallCard, DirectionsCard, HourlyForecast, PixCard, PlayerCard, RouteMap, TimerCard, WeatherIcon, WeatherSky                                                                   |
| **Assistente**  | EmojiBurst, PresenceOrb, RadialMenu, SpeechBubble, ThinkingBubble                                                                                                                                                  |
| **Movimento**   | BlackHole, Motion                                                                                                                                                                                                  |
| **Temas**       | SonidoProvider, ThemeGenerator, ThemeSwitcher                                                                                                                                                                      |

Os grupos são os mesmos da barra lateral da documentação.

### Tons

Componentes com a prop `tone` usam o mesmo vocabulário: `accent` (ação), `violet` (foco), `aqua` (progresso), `gold` (destaque), `success`, `warning`, `danger`, `info` e `neutral`. Cada componente aceita o subconjunto que faz sentido para ele. `ProgressBar` e `Sparkline` têm também `signature`, o gradiente de conquista.

Gradiente só no botão principal, no progresso e no avatar. Controles pequenos (checkbox, switch, abas, paginação, chips) usam `--sn-color-accent-solid`, a cor de ação já escurecida para passar 4,5:1 com `--sn-color-on-accent` em todos os temas (`createTheme` e o editor de tema geram o seu). Gaste o destaque num lugar só. `BarChart` aceita `highlight` (o rótulo da barra que importa; as outras ficam neutras), `PageHeader` tem `variant="plain"` para o cabeçalho sem caixa no fluxo da página, e `Sparkline` tem `fluid` para ocupar a largura do pai. Os blocos `Dashboard` e `Customers` aceitam `status` (`ready`, `loading`, `error`) e `onRetry`. `AreaChart`, `GroupedBarChart`, `DonutChart` e `BarChart` aceitam `loading`, `error`, `onRetry` e `emptyTitle`.

### Utilitários

| Para quê    | Exportações                                                                                        |
| ----------- | -------------------------------------------------------------------------------------------------- |
| Cor         | `accentStyle(hue)` (cor por seção), `toneVar(tone)`, `hueFrom`, `initials`                         |
| Movimento   | `burst` (confete), `flyTo` (cometa até a bandeja), `easeOutCubic`, `countValue`, `useCanvasLoop`   |
| Preferência | `useReducedMotion`, `useMotionPref`, `getMotionPref`, `setMotionPref`, `shouldAnimate`             |
| Layout      | `useSize`, `squarify`, `sizeTree`, `isRelated`                                                     |
| Formato     | `formatBytes`, `splitBytes`, `formatCount`, `formatAge`, `formatElapsed`, `baseName` (pt-BR)       |
| Brasil      | `maskBr`, `isValidCpf`, `isValidCnpj`, `formatBrl`, `pixPayload`, `crc16`                          |
| Tema        | `createTheme`, `themeToCss`, `contrastRatio`, `ensureContrast` (também em `@juninmd/sonido/theme`) |
| Camadas     | `usePopoverPosition`                                                                               |
| Classes     | `cx`                                                                                               |

## Para agentes de IA

O Sonido entrega o catálogo real (props, tipos, exemplos e tokens) para o seu agente, então o código gerado usa as props que existem.

**Servidor MCP** (Claude Code, Claude Desktop, Cursor, VS Code):

```json
{ "mcpServers": { "sonido": { "command": "npx", "args": ["-y", "-p", "@juninmd/sonido", "sonido-mcp"] } } }
```

| Ferramenta          | O que faz                                                                    |
| ------------------- | ---------------------------------------------------------------------------- |
| `search_components` | Busca por intenção ("upload", "data", "pix")                                 |
| `get_component`     | Props com tipo e obrigatoriedade, import e exemplo pronto                    |
| `list_components`   | Catálogo por grupo                                                           |
| `get_tokens`        | Tokens `--sn-*` de qualquer um dos 8 temas                                   |
| `list_blocks`       | Telas prontas para partir delas em vez de montar do zero                     |
| `get_block`         | Código completo de um bloco, com ícones e CSS                                |
| `create_theme`      | Tema a partir de uma cor, com contraste AA garantido                         |
| `validate_usage`    | Revisa o TSX gerado: import inexistente, prop obrigatória faltando, cor crua |
| `get_guidelines`    | Regras de UI: layout, escala de espaço e tipo, estados, acessibilidade       |
| `review_ui`         | Revisa TSX ou CSS contra as regras de UI antes de entregar                   |

No Claude Code: `claude mcp add sonido -- npx -y -p @juninmd/sonido sonido-mcp`.

**Regras de UI para o seu app**: `npx @juninmd/sonido rules --out AGENTS.md` grava as regras (layout com `Stack`/`Grid`/`Container`/`Section`, escala de espaço e tipo, estados obrigatórios) para o agente seguir, e `npx @juninmd/sonido lint src` confere o código: espaço fora da escala, texto abaixo de 13px, `transition: all`, botão sem `type`, `div` clicável, Card dentro de Card e larguras que vazam no celular.

**llms.txt**: [`/llms.txt`](https://juninmd.github.io/sonido/llms.txt) e [`/llms-full.txt`](https://juninmd.github.io/sonido/llms-full.txt) na documentação.

**Registry shadcn**: `npx shadcn add https://juninmd.github.io/sonido/r/date-picker.json` instala o exemplo já com a dependência.

## Idiomas e RTL

```tsx
<SonidoProvider locale="en-US" dir="ltr" messages={{ close: "Dismiss" }}>
  <App />
</SonidoProvider>;
```

Datas, números e todos os textos internos dos componentes (rótulos acessíveis, status, botões) seguem o `locale`. Vêm prontos pt, en e es; os outros caem em inglês e aceitam `messages`. Uma prop explícita (`label`, `clearLabel`...) sempre vence. Os componentes usam propriedades CSS lógicas e espelham com `dir="rtl"`. Na documentação, a barra de ferramentas troca idioma e direção de qualquer exemplo.

## Brasil primeiro

```tsx
<MaskedField label="CPF" mask="cpf" value={cpf} onChange={setCpf} />   // 123.456.789-09 + dígito verificador
<PixCard pixKey="loja@exemplo.com" name="Minha Loja" city="Recife" amount={49.9} />
pixPayload({ key, name, city, amount }) // "Pix copia e cola" com CRC16, padrão do Banco Central
```

## Tema da sua marca

```ts
import { createTheme, themeToCss } from "@juninmd/sonido/theme";
const css = themeToCss(createTheme({ accent: "#0ea5e9", mode: "light" }), ':root[data-theme="marca"]');
```

O `ThemeGenerator` faz o mesmo na documentação, com o contraste de cada par na tela. Para seguir o claro/escuro do sistema, chame `followSystemTheme()` (ou `followSystemTheme({ dark: "dracula", light: "canto-claro" })`).

## Qualidade

- **Acessibilidade**: [relatório axe](docs/a11y.md) com todos os componentes nos 8 temas.
- **Regressão visual**: `npm run test:visual` compara capturas dos componentes (Playwright). As imagens de referência são geradas no CI, na imagem oficial do Playwright: para atualizá-las, faça um commit com `[visual:update]` na mensagem.
- **Exemplos testados**: os testes montam todos os exemplos da documentação.
- **App de ponta a ponta**: `npm run test:app` empacota a biblioteca, cria um app com `sonido create`, confere tipos, build e lint, e testa todas as rotas em 12 larguras (320px a 1920px), em 7 aparelhos e redimensionando a janela: sem rolagem lateral, sem texto abaixo de 13px e com a navegação certa em cada tamanho.
- **Tamanho**: `npm run size` roda no CI com orçamento em gzip. Quem importa só o `Button` leva 2 kB de JS: o resto some no tree-shaking.

## Cards de atividade

Algo em andamento (chamada, música, timer, gravação, rota, entrega) num card que segue o tema, com a cor do `tone` no ícone e nos valores.

```tsx
<CallCard name="Ana Lima" subtitle="Celular" onAccept={atender} onDecline={recusar} />
<TimerCard duration={25 * 60} label="Foco" onDone={tocar} />
<ActivityCard tone="gold" leading={<ActivityIcon><Bike /></ActivityIcon>} title="Pedalada" trailing={<span className="sn-activity__value">2,0 km</span>} />
```

## Temas

<img src=".github/assets/themes.png" alt="O mesmo card em seis temas: Brasa, Alvorada, Hueco Mundo, Canto, Drácula e Aurora" width="100%" />

| Tema           | Ativar                     | Clima                                    |
| -------------- | -------------------------- | ---------------------------------------- |
| Brasa (padrão) | nada, é o `:root`          | escuro, coral aceso sobre carvão         |
| Alvorada       | `data-theme="light"`       | claro, céu lilás de manhã cedo           |
| Hueco Mundo    | `data-theme="hueco-mundo"` | escuro, osso e vermelho                  |
| Canto          | `data-theme="canto"`       | escuro, verde de terminal                |
| Orvalho        | `data-theme="canto-claro"` | claro, o verde do Canto em folha molhada |
| Drácula        | `data-theme="dracula"`     | escuro, roxo e rosa                      |
| Glass          | `data-theme="glass"`       | escuro, vidro fosco azul                 |
| Aurora         | `data-theme="aurora"`      | escuro, rosa e violeta                   |

Os ids (`light`, `canto-claro` etc.) não mudaram: só os nomes exibidos.

```ts
document.documentElement.dataset.theme = "aurora";
// ou <ThemeSwitcher value={tema} onChange={setTema} /> com a lavada circular
```

Tokens em JS: `import { color, space, duration } from "@juninmd/sonido/tokens"`. Só as variáveis: `@juninmd/sonido/tokens.css`.

## De onde veio cada peça

Sonido junta o melhor dos apps do juninmd:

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

## Desenvolvimento

```bash
npm install
npm run dev          # Storybook em http://localhost:6006
npm run check        # lint + tipos + auditoria do design system + testes
npm run build        # pacote em dist/
npm run build:docs   # site estático em storybook-static/ (com llms.txt e registry)
npm run mcp          # servidor MCP local (depois de npm run build)
npm run a11y:report  # axe em todos os exemplos × 8 temas → docs/a11y.md
npm run test:visual  # regressão visual (depois de npm run build:docs)
```

Os testes montam **todos os exemplos da documentação**, então o código que você copia da doc sempre funciona.

### Skills de auditoria

Em `.claude/skills/` há três skills para o Claude Code:

- **sonido-audit**: roda `npm run audit:ds`, lint, tipos e testes e corrige o que falhar.
- **sonido-a11y**: axe-core nos exemplos em todos os temas.
- **sonido-component**: passo a passo para criar ou portar um componente.

## Releases

Versões saem sozinhas a cada merge na `main`, pelo [semantic-release](https://github.com/semantic-release/semantic-release), a partir das mensagens de commit:

| Commit                        | Versão        |
| ----------------------------- | ------------- |
| `fix(button): foco no Safari` | patch `1.0.1` |
| `feat(toast): ação desfazer`  | minor `1.1.0` |
| `feat!: remove a prop tone`   | major `2.0.0` |

O commitlint valida as mensagens no `commit-msg` (husky) e no CI.

## Contribuir

1. Crie uma branch, faça commits semânticos e abra um PR.
2. O CI roda lint, tipos, auditoria, testes, build do pacote e da documentação.
3. No merge, a `main` publica no npm e atualiza a documentação.

## Licença

[MIT](LICENSE) © juninmd
