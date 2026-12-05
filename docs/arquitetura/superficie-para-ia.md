# Superfície para IA

Volta: [índice](README.md) · [visão geral](../SYSTEM_DESIGN.md) · guia de uso: [guia/ia.md](../guia/ia.md)

O repositório é feito para agentes não adivinharem API.

| Artefato                                       | Origem                                                            | Uso                                                                             |
| ---------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `CLAUDE.md`, `AGENTS.md`                       | escritos à mão                                                    | comandos, mapa e regras (Claude Code, Codex etc.)                               |
| `docs/SYSTEM_DESIGN.md`                        | à mão                                                             | arquitetura                                                                     |
| `cli/ui-rules.md`                              | à mão                                                             | fonte única das regras de UI (`sonido rules`, `llms.txt`, MCP `get_guidelines`) |
| `dist/registry.json`                           | `scripts/build-registry.mjs` (tipos + histórias, props via JSDoc) | catálogo lido pelo MCP                                                          |
| `public/llms.txt`, `llms-full.txt`, `r/*.json` | build-registry                                                    | índice para LLMs e registry compatível com shadcn                               |
| `.claude/skills/*`                             | à mão                                                             | procedimentos: component, audit, a11y, ui-review                                |

## Servidor MCP (`mcp/server.mjs`, bin `sonido-mcp`, sem dependências)

Ferramentas: `list_components`, `get_component`, `search_components`, `get_tokens`, `list_blocks`, `get_block`, `create_theme`, `validate_usage`, `get_guidelines`, `review_ui`, `get_tailwind_setup`. Prompts: `build-screen`, `setup-tailwind-v4`. Requer `npm run build` antes.

```mermaid
flowchart LR
  Agente --> MCP[mcp/server.mjs]
  MCP --> REG[dist/registry.json]
  MCP --> LINT[cli/lint.mjs]
  MCP --> BLK[blocks/blocks.json]
  REG --- G[tipos + histórias + JSDoc]
```

## CLI (`cli/sonido.mjs`)

`create`, `init`, `add`, `list`, `theme`, `tokens`, `mcp`, `lint`, `rules`. `lint` é a mesma regra usada por `audit:ds` e pelo MCP `review_ui`, então o agente se corrige antes do CI.

## Manter descobrível

- Documente props com JSDoc (vira resposta do MCP).
- Exemplo de história é material copiado por agentes: siga as regras de UI nele.
- Mudou estrutura ou comando? Atualize `CLAUDE.md`, `AGENTS.md` e esta pasta no mesmo PR.
