# CLAUDE.md

Sonido (`@juninmd/sonido`): design system React em pt-BR, com 8 temas, tokens `--sn-*`, CSS próprio (prefixo `sn-`, sem Tailwind obrigatório), Storybook como documentação, CLI e servidor MCP.

> **Design completo:** [docs/SYSTEM_DESIGN.md](docs/SYSTEM_DESIGN.md) (índice em [docs/arquitetura/README.md](docs/arquitetura/README.md)). Regras detalhadas: [AGENTS.md](AGENTS.md). Regras de UI: [cli/ui-rules.md](cli/ui-rules.md).

## Comandos

```bash
npm ci                 # instalar
npm run dev            # Storybook em :6006
npm run check          # lint + tipos + audit:ds + testes (rode antes de todo push)
npm run lint:fix       # Biome (formatação e lint)
npm run build          # pacote em dist/ (Vite lib + tsc + tokens + css + registry)
npm run build:docs     # Storybook estático + registry (exigido por test:visual/test:layout)
npm run test:visual    # regressão visual (Playwright)
npm run test:layout    # 320 a 1280px sem rolagem lateral
npm run test:app       # sonido create + build + e2e responsivo
```

## Mapa do repositório

| Caminho                  | O que é                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------- |
| `src/components/<Nome>/` | `<Nome>.tsx`, `<Nome>.css`, `index.ts` (exportar em `src/index.ts`, ordem alfabética) |
| `src/tokens/tokens.css`  | Fonte única dos tokens dos 8 temas (`data-theme`)                                     |
| `src/stories/`           | Histórias com editor ao vivo; a constante `code` é testada                            |
| `src/test/`              | Vitest (jsdom); `examples.test.tsx` monta todos os exemplos                           |
| `blocks/`                | Telas prontas (`blocks.json` é o manifesto)                                           |
| `cli/`, `mcp/`           | CLI `sonido` e servidor MCP, sem dependências                                         |
| `scripts/`               | audit, registry, tokens, css por componente, size, a11y                               |
| `visual/`, `e2e/`        | Regressão visual e e2e do app gerado                                                  |
| `templates/app/`         | Modelo do `sonido create`                                                             |
| `.claude/skills/`        | `sonido-component`, `sonido-audit`, `sonido-a11y`, `sonido-ui-review`                 |

## Regras que quebram o CI

1. Componente novo: pasta + export + história + `data-slot` kebab-case e `...rest` na raiz (`src/test/shadcn-contract.test.tsx`).
2. Cores, raios, espaços e durações só via `--sn-*`; token novo precisa de valor nos 8 temas.
3. `<button type="button">`, alvos de 44px no toque, foco visível, movimento respeita `prefers-reduced-motion`.
4. Commits Conventional (commitlint): `fix` patch, `feat` minor, `feat!` major. Releases são automáticos (semantic-release); não edite `CHANGELOG.md` nem a versão.
5. Botão não sublinha (a classe `.sn-link` é só para link de verdade em texto); regras em [docs/arquitetura/botao-vs-link.md](docs/arquitetura/botao-vs-link.md).
6. Nunca pule ou desative teste para passar o CI. `biome-ignore` só com motivo.
7. Imagens de `visual/__screenshots__` só mudam por commit com `[visual:update]` (gerado no CI).

## Skills

Criar componente: `sonido-component`. Antes do PR: `sonido-audit` e `sonido-ui-review`. Mudou cor ou tema: `sonido-a11y`.
