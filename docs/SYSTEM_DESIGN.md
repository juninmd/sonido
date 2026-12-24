# System design do Sonido

> Resumo de arquitetura. Detalhes em [docs/arquitetura/](arquitetura/README.md). Regras operacionais: [AGENTS.md](../AGENTS.md).

## 1. Objetivo e escopo

O Sonido (`@juninmd/sonido`) é uma biblioteca React de componentes e um design system: componentes, 10 temas, tokens, telas prontas (blocos), CLI e servidor MCP. É distribuído no npm e documentado em Storybook (GitHub Pages).

Metas: acessibilidade WCAG 2.2 AA verificada nos 10 temas; funcionar sem Tailwind e com Tailwind v4; ser fácil para agentes de IA usarem sem inventar API; pacote pequeno (orçamento de gzip em `npm run size`).
Fora de escopo: CSS-in-JS, dependência de Tailwind, estado global de app.

## 2. Visão geral

```mermaid
flowchart LR
  subgraph Fonte
    T[src/tokens/tokens.css] --> C[src/components/*]
    B[blocks/*]
    S[src/stories/*]
  end
  C --> V[Vite lib + tsc]
  T --> TK[build-tokens: DTCG + tailwind.css]
  C --> CSS[build-css: css por componente]
  S --> R[build-registry]
  B --> R
  V --> D[(dist/)]
  TK --> D
  CSS --> D
  R --> D
  R --> P[(public/: llms.txt, r/*.json)]
  D --> NPM[npm @juninmd/sonido]
  D --> CLI[cli/sonido.mjs]
  D --> MCP[mcp/server.mjs]
  S --> SB[Storybook] --> GH[GitHub Pages]
  P --> SB
```

## 3. Módulos

| Módulo                                         | Responsabilidade                                                  | Detalhe                                                |
| ---------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------ |
| `src/components`                               | Um componente por pasta (tsx + css + index)                       | [componentes](arquitetura/componentes-temas-tokens.md) |
| `src/tokens`, `src/base.css`, `src/motion.css` | Tokens dos temas, reset, movimento (`sn-m-*`)                     | idem                                                   |
| `src/utils`                                    | `cx`, `Slot`, `createTheme`, formatadores pt-BR, hooks            | idem                                                   |
| `blocks/`                                      | 10 telas prontas, copiadas pela CLI                               | [IA](arquitetura/superficie-para-ia.md)                |
| `cli/`, `mcp/`                                 | `create/init/add/list/theme/tokens/lint/rules/mcp` e servidor MCP | idem                                                   |
| `scripts/`                                     | Build auxiliar e auditoria                                        | [build](arquitetura/build-e-pacote.md)                 |
| `visual/`, `e2e/`                              | Regressão visual, layout e e2e                                    | [qualidade](arquitetura/qualidade-e-pipeline.md)       |

## 4. Fluxo de dados de estilo

`tokens.css` define `--sn-*` em `:root` (tema `dark`) e sobrescreve em `[data-theme="..."]`. O CSS de cada componente só lê tokens. Trocar tema é trocar o atributo no elemento raiz; `createTheme({ accent })` gera tema com contraste AA a partir de uma cor.

```mermaid
flowchart TD
  A[data-theme no elemento] --> B[tokens --sn-* resolvidos]
  B --> C[CSS sn-* do componente]
  B --> D[tailwind.css: @theme inline var--sn-*]
  C --> E[camadas: tokens, base, components, motion]
```

## 5. Ciclo de vida de uma mudança

```mermaid
sequenceDiagram
  participant Dev as Autor/Agente
  participant Git as Branch + PR
  participant CI as CI (check no PR)
  participant Main as main
  participant Rel as semantic-release
  Dev->>Git: commit Conventional (commitlint no hook)
  Git->>CI: commitlint, lint, tipos, audit:ds, testes
  CI-->>Dev: falhou? ajustar
  Note over Git,CI: build, size, visual e app: às segundas ou sob demanda
  CI->>Main: merge
  Main->>Rel: publish.yml (manual)
  Rel->>Rel: versão, CHANGELOG, npm, GitHub release
  Main->>Main: docs.yml publica site e Storybook (às segundas ou manual)
```

## 6. Decisões-chave (resumo)

CSS próprio com `@layer` em vez de Tailwind/CSS-in-JS; tokens como fonte única exportada para DTCG e Tailwind; contrato shadcn (`data-slot`, `className`, `...rest`) sem dependência do shadcn; histórias como fonte do catálogo para IA; baselines visuais geradas só no CI. Justificativas e custos em [decisoes.md](arquitetura/decisoes.md). Botão não sublinha e link em texto sim: [botao-vs-link.md](arquitetura/botao-vs-link.md).

## 7. Como um agente deve trabalhar aqui

1. Ler [AGENTS.md](../AGENTS.md) e, se precisar de contexto, este arquivo; `cli/ui-rules.md` antes de mexer em tela.
2. Usar o MCP (`get_component`, `get_tokens`, `review_ui`) ou `dist/registry.json` em vez de adivinhar props.
3. Seguir a skill do tipo de tarefa em `.claude/skills/`.
4. Rodar `npm run check` e as skills de revisão antes do PR; PR em pt-BR, commits Conventional.
