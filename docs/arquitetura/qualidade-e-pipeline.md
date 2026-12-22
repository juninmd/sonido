# Qualidade e pipeline

Volta: [índice](README.md) · [visão geral](../SYSTEM_DESIGN.md)

## Camadas de verificação

| Camada         | Comando                    | O que garante                                                                                     |
| -------------- | -------------------------- | ------------------------------------------------------------------------------------------------- |
| Lint e formato | `npm run lint` (Biome)     | estilo; `biome-ignore` só com motivo                                                              |
| Tipos          | `npm run typecheck`        | TS estrito                                                                                        |
| Auditoria      | `npm run audit:ds`         | prefixo `sn-`, tokens, exports, histórias, cores cruas, `type` em botões, lint de UI nos exemplos |
| Unidade        | `npm test` (Vitest, jsdom) | comportamento, contrato shadcn, contraste, exemplos das histórias                                 |
| Tamanho        | `npm run size`             | orçamento gzip                                                                                    |
| Acessibilidade | `npm run a11y:report`      | axe nos exemplos × 8 temas                                                                        |
| Layout         | `npm run test:layout`      | 320/390/768/1024/1280px, sem rolagem lateral, texto ≥ 13px, alvo ≥ 24px                           |
| Visual         | `npm run test:visual`      | screenshots de `visual/__screenshots__`                                                           |
| App            | `npm run test:app`         | `sonido create` com o pacote empacotado, build, lint e Playwright em 12 larguras e 7 aparelhos    |

`npm run check` = lint + tipos + auditoria + testes (rode antes do push).

## Storybook

Storybook 11 (`.storybook/`), addons docs e a11y. Cada história tem editor ao vivo (`live.tsx`, react-live) e botão de copiar código. O build roda `build-registry` antes, que gera `public/llms.txt`, `llms-full.txt`, `ui-rules.md` e `r/*.json`.

## CI

```mermaid
flowchart TD
  PR[Pull request com código] --> CK[ci.yml check: commitlint e npm run check]
  CK --> M[merge em main]
  AG[Segunda-feira ou workflow_dispatch] --> CF[ci.yml completo: check, build, size, visual e app]
  AG --> DOC[docs.yml: site e Storybook no Pages]
  MAN[Só workflow_dispatch] --> PUB[publish.yml: semantic-release, npm via OIDC]
  MAN --> VU[visual-update.yml: regenera as imagens]
  MAN --> VA[validate.yml: npm run check]
```

PR que só toca em `.md` ou `docs/` não inicia o CI. Para rodar visual, app, build e tamanho numa branch: `gh workflow run ci.yml --ref <branch>`.

## Regressão visual

As baselines só valem se geradas na imagem oficial do Playwright. Para atualizar, dispare `gh workflow run visual-update.yml --ref <branch>`: ele regenera, commita na própria branch e dispara CI e Validate por `workflow_dispatch`. Não empurre outro commit enquanto ele roda (o push dele seria rejeitado; dispare de novo).

## Commits e release

Conventional Commits validados por commitlint (hook `commit-msg` e CI); tipos permitidos: build, chore, ci, docs, feat, fix, merge, perf, refactor, revert, style, test; assunto não pode ser Start Case, PascalCase ou MAIÚSCULO. Husky roda também `npm run lint` no pré-commit. `semantic-release` (`.releaserc.json`) publica no npm, atualiza `CHANGELOG.md` e `package.json` e cria a release (`chore(release): x.y.z [skip ci]`). Branch `next` gera pré-release.

## Fluxo de contribuição

1. Branch a partir de `main`; mudança pequena e focada.
2. Componente novo: skill `sonido-component`.
3. `npm run check`; para UI, skills `sonido-ui-review`, `sonido-a11y`, `sonido-audit`; com mudança visual, anexar prints antes/depois.
4. PR com título Conventional; esperar CI verde; squash merge.
   Detalhes: [CONTRIBUTING.md](../../CONTRIBUTING.md).
