# AGENTS.md

**Sonido** (`@juninmd/sonido`): design system React em pt-BR, com 10 temas, tokens `--sn-*`, CSS próprio (prefixo `sn-`), CLI e servidor MCP. Sem dependências em runtime além do React 19.

Este arquivo é a fonte única das instruções para agentes (o `CLAUDE.md` só o importa). Leia-o inteiro, depois abra apenas o que a tarefa pedir.

## Ache antes de abrir arquivos

Há mais de 250 pastas de componentes: quase tudo que você vai precisar já existe. `npm run registry` leva segundos, não exige build e gera o catálogo em `public/` e `dist/registry.json`.

| Quero saber                       | Comando                                                               |
| --------------------------------- | --------------------------------------------------------------------- |
| Já existe algo que faz X?         | `npm run registry && grep -i "<palavra>" public/llms.txt`             |
| Qual componente usar em cada caso | seção "Guia de escolha rápida" no início de `public/llms.txt`         |
| Componentes por grupo             | `grep -rhoE 'title: "[^"]+"' src/stories`                             |
| Props e exemplo de uso            | `src/components/<Nome>/<Nome>.tsx` e `src/stories/<Nome>.stories.tsx` |
| Quem usa um componente (impacto)  | `grep -rlE 'from "\.\./<Nome>[/"]' src/components`                    |
| Testes que cobrem um componente   | `grep -rl "<Nome>" src/test`                                          |

Não leia inteiros: `public/llms-full.txt` (600 KB), `src/components/SonidoProvider/messages.ts`, `CHANGELOG.md` e `package-lock.json`. Busque neles.

## Da tarefa ao arquivo

| Tarefa                   | Onde mexer                                                                                       | Confira com                                               |
| ------------------------ | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Corrigir componente      | `src/components/<Nome>/` e um teste em `src/test/` que falhe antes da correção                   | `npx vitest run src/test/<arquivo>`                       |
| Criar componente         | Skill `sonido-component`: pasta (`.tsx`, `.css`, `index.ts`), export em `src/index.ts`, história | `npm run check`, `npm run build && npm run size`          |
| Mudar cor ou token       | `src/tokens/tokens.css` nos 10 temas, em `oklch()`, e os espelhos listados em "Armadilhas"       | Skill `sonido-a11y`                                       |
| Texto interno            | `src/components/SonidoProvider/messages.ts`, em `ptBR`, `en` e `es`                              | `npx vitest run src/test/i18n.test.tsx`                   |
| Exemplo da documentação  | Constante `code` em `src/stories/<Nome>.stories.tsx`                                             | `npx vitest run src/test/examples.test.tsx`               |
| Tela pronta (bloco)      | `blocks/<Nome>.tsx`, `blocks/blocks.css` (`sn-blk-*`) e o manifesto `blocks/blocks.json`         | `npx vitest run src/test/blocks.test.tsx`                 |
| Regra de UI              | Texto em `cli/ui-rules.md`; verificação em `cli/lint.mjs` (TSX) ou `scripts/css-rules.mjs` (CSS) | `npm run audit:ds`                                        |
| CLI ou app gerado        | `cli/sonido.mjs`, `cli/sync.mjs`, `templates/app/`                                               | `npx vitest run src/test/cli.test.ts`, `npm run test:app` |
| Servidor MCP ou catálogo | `mcp/server.mjs`, `scripts/build-registry.mjs`                                                   | `npx vitest run src/test/mcp.test.ts`                     |
| Site e Storybook         | `site/` (Astro, raiz do Pages) e `.storybook/` (publicado em `/storybook/`)                      | `npm run build:docs && npm run build:site`                |

## Como as partes se ligam

```text
src/tokens/tokens.css ─┬─> src/components/*/*.css ──> dist/sonido.css, dist/css/*
                       └─> scripts/build-tokens.mjs ─> tokens.json (DTCG), tailwind.css
src/components/*.tsx ──> src/index.ts ──> dist/index.js
tipos + JSDoc + src/stories ──> scripts/build-registry.mjs ──> dist/registry.json ──> MCP e CLI
                                                          └──> public/ (llms.txt, r/*.json)
```

- Trocar de tema é trocar `data-theme`; o CSS dos componentes só lê tokens.
- Camadas do CSS, nesta ordem: `sonido.tokens`, `sonido.base`, `sonido.components`, `sonido.motion`.
- JSDoc das props e `code` das histórias são o que outros agentes recebem pelo MCP: trate como API pública.
- `dist/` e `public/` são gerados e ignorados pelo git. Nunca edite à mão.

Detalhes, só se precisar: [visão geral](docs/SYSTEM_DESIGN.md), [componentes e tokens](docs/arquitetura/componentes-temas-tokens.md), [build](docs/arquitetura/build-e-pacote.md), [qualidade e CI](docs/arquitetura/qualidade-e-pipeline.md), [decisões](docs/arquitetura/decisoes.md).

## Reutilize, não duplique

Procure aqui antes de escrever um utilitário, hook ou padrão novo. Se copiar o mesmo trecho pela segunda vez, extraia para `src/utils/`.

| Precisa de                           | Use                                                                                          |
| ------------------------------------ | -------------------------------------------------------------------------------------------- |
| Juntar classes                       | `cx`                                                                                         |
| `asChild`, juntar refs ou props      | `Slot`, `mergeRefs`, `mergeProps` (`src/utils/Slot.tsx`)                                     |
| Cor por `tone`                       | `Tone`, `toneVar`, `seriesTone` (`src/utils/tone.ts`)                                        |
| Texto, idioma e locale               | `useSonido()`: `messages`, `locale`, `dir`                                                   |
| Formatar bytes, contagem e tempo     | `src/utils/format.ts`                                                                        |
| BRL, CPF, CNPJ, CEP, telefone, Pix   | `src/utils/br.ts`, `src/utils/pix.ts`                                                        |
| Modal ou gaveta                      | `Dialog` (`Sheet` é um `Dialog`), sobre `<dialog>` nativo                                    |
| Camada ancorada no gatilho           | `Popover`; por baixo, `src/utils/anchor.ts` com `usePopoverPosition` de reserva              |
| Menu com teclado e submenu           | `src/components/DropdownMenu/menu-core.tsx` (base de `ContextMenu`, `Menubar` e `HoverCard`) |
| Busca por digitação em lista         | `src/utils/typeahead.ts`                                                                     |
| Reagir a scroll e resize             | `onViewportChange` (`src/utils/viewport-listener.ts`)                                        |
| Medir elemento                       | `useSize`                                                                                    |
| Copiar para a área de transferência  | `useCopy`                                                                                    |
| Movimento reduzido                   | `useReducedMotion`; `shouldAnimate` e `useMotionPref` para respeitar a escolha do usuário    |
| Microanimação de entrada e estado    | Keyframes `sn-m-*` de `src/motion.css` dentro de `prefers-reduced-motion: no-preference`     |
| Animação em canvas                   | `useCanvasLoop` (pausa fora da tela e com a aba oculta)                                      |
| Carregando, erro e vazio             | `DataState`                                                                                  |
| Legenda, eixo e curva de gráfico     | `Legend`; `axisScale`, `niceMax` e `smoothPath` (`src/components/AreaChart/chartUtils.ts`)   |
| Layout e texto                       | `Container`, `Section`, `Stack`, `Grid`, `Text`                                              |
| Ícone                                | `SonidoIcon`                                                                                 |
| Nome do shadcn (`Input`, `Progress`) | Alias em `src/shadcn.tsx`, sem reimplementar                                                 |

## Regras

Verificadas pelo `npm run check` (auditoria, lint ou testes):

- `data-slot` em kebab-case na raiz do componente.
- Pasta com `index.ts`, export em `src/index.ts` e história com editor ao vivo.
- Classes `sn-*`. Sem Tailwind e sem CSS-in-JS dentro da biblioteca.
- Todo componente visível tem movimento, próprio ou da peça que usa (`src/test/micro-motion.test.ts`). Bloco grande entra com `sn-m-soften`, que não desloca nem some.
- `<button type="button">`. Botão não sublinha; `.sn-link` é só para link de verdade ([botão ou link](docs/arquitetura/botao-vs-link.md)).
- `:hover` dentro de `@media (hover: hover)`, `:focus-visible` em vez de `:focus`, sem `!important` e sem `transition: all`. Anime só `transform` e `opacity`. Exceção legítima: `/* sonido-lint-ignore: motivo */`.

Dependem da sua revisão (algumas só geram aviso):

- `className` e `...rest` repassados à raiz (o teste de contrato só cobre uma amostra).
- Cor, raio, espaço, sombra e duração só de `--sn-*`. Token novo tem valor nos 10 temas: `dark` (padrão), `light`, `hueco-mundo`, `canto`, `canto-claro`, `dracula`, `glass`, `aurora`, `papel` e `papel-escuro`.
- Acessibilidade WCAG 2.2 AA: contraste nos 10 temas, foco visível, alvo de 44px no toque, nada interativo dentro de interativo.
- Animação só com `--sn-dur-*` ou sob `prefers-reduced-motion: no-preference`.
- Texto interno nunca fixo no componente. Propriedades lógicas (`inset-inline-*`, `padding-inline-*`) para RTL.
- `tone` usa `accent`, `violet`, `aqua`, `gold`, `success`, `warning`, `danger`, `info` e `neutral`. Ao renomear prop ou valor, mantenha o antigo como alias obsoleto.
- Componente de dados aceita `loading`, `error` e `onRetry`.
- Blocos importam só `@juninmd/sonido`, `react` e `./icons`, porque a CLI copia o arquivo como está.
- `biome-ignore` só com motivo concreto. Nunca pule ou desative um teste para o CI passar.
- Arquivos com menos de 300 linhas: divida por responsabilidade dentro da pasta do componente.

Vai mexer em tela, história ou bloco? Leia [cli/ui-rules.md](cli/ui-rules.md) (layout, escala, tipografia, estados e texto) e feche com a skill `sonido-ui-review`.

## Comandos

| Objetivo                        | Comando                                                                  |
| ------------------------------- | ------------------------------------------------------------------------ |
| Instalar                        | `npm ci`                                                                 |
| Storybook em `:6006`            | `npm run dev`                                                            |
| Um teste só, durante o trabalho | `npx vitest run src/test/<arquivo>`                                      |
| Formatar e corrigir lint        | `npm run lint:fix`                                                       |
| **Antes de todo push**          | `npm run check` (lint, tipos, auditoria e testes)                        |
| Pacote e orçamento de tamanho   | `npm run build && npm run size`                                          |
| Layout de 320 a 1280px          | `npm run build:docs && npm run test:layout`                              |
| Regressão visual                | `npm run build:docs && npm run test:visual`                              |
| Relatório de acessibilidade     | `npm run build:docs && npm run a11y:report`                              |
| Imagens do README               | `npm run build && npm run build:docs && npm run screenshots`             |
| App gerado, ponta a ponta       | `npm run test:app`                                                       |
| CLI e MCP locais                | `npm run build`, depois `node cli/sonido.mjs <comando>` ou `npm run mcp` |

Skills em `.claude/skills/`: `sonido-component` (criar), `sonido-audit` (antes do PR), `sonido-ui-review` (mudou UI) e `sonido-a11y` (mudou cor ou tema).

## PR, CI e release

- Commits Conventional, conferidos no hook e no CI: `fix` gera patch, `feat` minor, `feat!` ou `BREAKING CHANGE:` major. Não edite a versão nem o `CHANGELOG.md`.
- **O CI do PR roda só commitlint e `npm run check`**, e nem inicia se o PR só tocar em `.md` ou `docs/`. Build, tamanho, visual e app gerado rodam às segundas ou sob demanda: `gh workflow run ci.yml --ref <branch>`. Rode localmente o que a sua mudança afeta.
- Mudança visual: anexe antes e depois no PR. As imagens de `visual/__screenshots__` só valem geradas no CI: `gh workflow run visual-update.yml --ref <branch>`. O workflow faz push na branch, então não empurre nada enquanto ele roda.
- **Cada push na `main` publica no npm** (`publish.yml`, semantic-release com OIDC), quando há `fix`, `feat` ou mudança que quebra. `docs`, `chore` e `ci` não publicam. A documentação (`docs.yml`) é publicada às segundas ou sob demanda.
- Nunca faça commit de segredos (`.env`, tokens).

## Armadilhas

- Alguns valores de token têm espelho em hex: `src/tokens/index.ts`, `SONIDO_THEMES` em `src/components/ThemeSwitcher/ThemeSwitcher.tsx` e `src/components/ThemeEditor/theme-editor-data.ts`. Mudou a cor, atualize os três.
- `Icon` nos exemplos das histórias é um ajudante do editor ao vivo, não um export. No pacote, use `SonidoIcon`.
- O piso de 44px no toque fica no fim de `src/motion.css`, na última camada, para vencer o `min-height` dos componentes.
- A tag da imagem `mcr.microsoft.com/playwright` nos workflows precisa ser a mesma versão do `@playwright/test`.
- Mudou estrutura, comando ou workflow? Atualize este arquivo no mesmo PR. `src/test/agents-doc.test.ts` falha se um caminho ou script citado aqui deixar de existir.
