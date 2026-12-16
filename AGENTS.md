# AGENTS.md

Guia para agentes (Claude Code, Codex, etc.) que trabalham no **Sonido**, o design system React do juninmd publicado como `@juninmd/sonido`.

Resumo curto em [CLAUDE.md](CLAUDE.md); arquitetura completa em [docs/SYSTEM_DESIGN.md](docs/SYSTEM_DESIGN.md).

## Comandos

| Objetivo                       | Comando                                           |
| ------------------------------ | ------------------------------------------------- |
| Instalar                       | `npm ci`                                          |
| Documentação local (Storybook) | `npm run dev`                                     |
| Tudo que o CI roda             | `npm run check` (lint, tipos, auditoria, testes)  |
| Build do pacote                | `npm run build`                                   |
| Build da documentação          | `npm run build:docs`                              |
| Catálogo para IA (registry)    | `npm run registry` (roda no build)                |
| Servidor MCP local             | `npm run mcp` (depois do build)                   |
| Relatório de acessibilidade    | `npm run a11y:report` (depois do build:docs)      |
| Regressão visual               | `npm run test:visual` (depois do build:docs)      |
| CLI local                      | `node cli/sonido.mjs <comando>` (depois do build) |
| Lint de UI                     | `node cli/sonido.mjs lint src blocks`             |
| Layout em 320 a 1280px         | `npm run test:layout` (depois do build:docs)      |
| App do zero, ponta a ponta     | `npm run test:app` (create + build + Playwright)  |

Rode `npm run check` antes de todo push.

## Estrutura

- `src/components/<Nome>/`: `<Nome>.tsx`, `<Nome>.css` e `index.ts`. Exporte em `src/index.ts` (ordem alfabética).
- `src/tokens/tokens.css`: tokens `--sn-*` dos 8 temas. `src/tokens/index.ts` espelha em JS.
- `src/stories/<Nome>.stories.tsx`: a constante `code` é o exemplo do editor ao vivo e do botão "Copiar código". Ela é montada pelos testes.
- `src/test/`: testes Vitest. `examples.test.tsx` monta todos os exemplos da documentação.
- `scripts/audit.mjs`: auditoria do design system (`npm run audit:ds`).
- `.claude/skills/`: skills `sonido-audit`, `sonido-a11y`, `sonido-component` e `sonido-ui-review`.
- `cli/ui-rules.md`: regras de UI (fonte única do `sonido rules`, do `llms.txt` e da ferramenta MCP `get_guidelines`). `cli/lint.mjs`: as regras checáveis, usadas pelo `sonido lint`, pela auditoria e pela ferramenta MCP `review_ui`.
- `templates/app/`: modelo do `sonido create` (Vite + React + TS, roteador mínimo em `src/router.tsx`, rotas em `src/App.tsx`). Placeholders `{{name}}` e `{{title}}`; o `index.html` é HTML válido e a CLI troca `lang` e `data-theme`.
- `e2e/`: `scripts/e2e-app.mjs` cria o app com o pacote recém-empacotado e `e2e/app.spec.ts` testa rotas, gaveta, tablet e redimensionamento em 12 larguras e 7 aparelhos (job `app` do CI).
- `visual/layout.spec.ts`: toda história em 320, 390, 768, 1024 e 1280px sem rolagem lateral, sem texto abaixo de 13px e sem alvo abaixo de 24px.
- `mcp/server.mjs`: servidor MCP sem dependências (`bin: sonido-mcp`). Lê `dist/registry.json`, gerado por `scripts/build-registry.mjs` a partir dos tipos e das histórias: documente props com JSDoc, que viram a resposta do `get_component`.
- `blocks/`: telas prontas (`blocks.json` é o manifesto). Importam só de `"@juninmd/sonido"` (alias para `src/index.ts` no Vite e no tsconfig), `react` e `./icons`, porque a CLI copia o arquivo como está para o app de quem usa. CSS em `blocks.css`, com classes `sn-blk-*`.
- `cli/sonido.mjs`: CLI sem dependências (`bin: sonido`): `create`, `init`, `add`, `list`, `theme`, `tokens`, `mcp`, `lint`, `rules`.
- `scripts/build-tokens.mjs`: gera `dist/tokens.json` (DTCG) e `dist/tailwind.css` a partir de `tokens.css`.
- `visual/`: regressão visual com Playwright; imagens de referência em `visual/__screenshots__`, geradas no CI (imagem oficial do Playwright). Para regenerar, commit com `[visual:update]` na mensagem. O workflow dá push na própria branch: não empurre outro commit enquanto ele roda, senão o push dele é rejeitado e as imagens não são atualizadas (dispare de novo com outro commit `[visual:update]`). A tag da imagem `mcr.microsoft.com/playwright` nos workflows precisa ser a mesma versão do `@playwright/test` do `package.json`.
- Textos internos dos componentes vêm de `useSonido().messages` (`SonidoProvider`), não de strings fixas. Prefira propriedades lógicas (`inset-inline-*`, `padding-inline-*`) para funcionar em RTL.

## Regras

- **CSS:** classes com prefixo `sn-`. Cores, raios, espaços e durações vêm de tokens `--sn-*`. Sem Tailwind e sem CSS-in-JS.
- **Tokens:** todo token novo precisa de valor nos 8 temas: `dark`, `light`, `hueco-mundo`, `canto`, `canto-claro`, `dracula`, `glass` e `aurora`.
- **Movimento:**
  - animação só sob `prefers-reduced-motion: no-preference` ou usando `--sn-dur-*`;
  - canvas via `useCanvasLoop`.
- **Acessibilidade (WCAG 2.1 AA):**
  - contraste verificado com axe nos 8 temas;
  - `<button type="button">`;
  - alvos de 44px;
  - foco visível;
  - nada interativo dentro de interativo.
- **Tons:** a prop `tone` usa o vocabulário comum (`accent`, `violet`, `aqua`, `gold`, `success`, `warning`, `danger`, `info`, `neutral`). Nome novo fora dele precisa de motivo; renomear um valor antigo mantém o antigo como alias obsoleto.
- **Componentes:** cada componente novo precisa de história em `src/stories` com editor ao vivo. A auditoria falha sem ela.
- **Lint:** `biome-ignore` só com motivo concreto.
- **Testes:** nunca desative ou pule um teste para o CI passar.

## Qualidade de UI

Leia `cli/ui-rules.md` antes de mexer em qualquer tela. O essencial:

- **Layout:** monte com `Container`, `Section`, `Stack` e `Grid`. Espaço só da escala (`gap="xs|sm|md|lg|xl|2xl|3xl"` ou `var(--sn-space-*)`); os meios-passos `--sn-space-1-5` e `--sn-space-2-5` são só para controles densos. Nada vaza em 390px: filhos de grid e flex com `min-width: 0`, colunas com `minmax(0, 1fr)`.
- **Tipo:** corpo em 3 tamanhos (`--sn-text-xs` 13px, `-sm` 15px, `-lg` 18px), nada menor que 13px, sem CAIXA ALTA espaçada. Em exemplo, use `Text`.
- **Estados:** componente de dados aceita `loading`, `error` e `onRetry` e mostra o vazio sozinho (via `DataState`).
- **Sem enfeite:** sem sobrelinha ou selo acima do título, sem Card dentro de Card, sem numeração decorativa, uma ação primária por seção.
- **Alvos:** controle médio usa `--sn-control-h` (40px com mouse, 44px no toque); nada clicável abaixo de 24px.
- **Movimento:** interações com `--sn-dur-fast|--sn-dur|--sn-dur-slow`; dados que se movem com `--sn-dur-data`. Os tokens zeram com movimento reduzido.
- **Exemplos das histórias** são o material que os agentes copiam: seguem as mesmas regras (a auditoria roda o lint neles).

Antes de abrir PR: rode a skill `sonido-ui-review`.

## Commits e releases

- Commits semânticos (Conventional Commits), validados pelo commitlint no hook `commit-msg` e no CI.
- Cada tipo de commit gera um tipo de versão no merge em `main`:
  - `fix:` gera patch;
  - `feat:` gera minor;
  - `feat!:` ou `BREAKING CHANGE:` gera major.
- No merge em `main`, o semantic-release publica no npm (secret `NPM_TOKEN`). O workflow `docs.yml` publica a documentação no GitHub Pages.
- Nunca faça commit de segredos (`.env`, tokens).
