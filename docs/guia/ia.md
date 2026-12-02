# Sonido para IA

[← Documentação](../README.md)

Agentes de IA erram quando inventam props. O Sonido entrega ao agente o catálogo real (props, tipos, exemplos testados e tokens), então o código gerado usa o que existe.

## Servidor MCP

Funciona no Claude Code, Claude Desktop, Cursor, VS Code e em qualquer cliente MCP.

**Claude Code:**

```bash
claude mcp add sonido -- npx -y -p @juninmd/sonido sonido-mcp
```

**Outros clientes** (`mcp.json`, `claude_desktop_config.json`...):

```json
{
  "mcpServers": {
    "sonido": { "command": "npx", "args": ["-y", "-p", "@juninmd/sonido", "sonido-mcp"] }
  }
}
```

| Ferramenta           | O que faz                                                                         |
| -------------------- | --------------------------------------------------------------------------------- |
| `search_components`  | Busca por intenção com sinônimos PT/EN ("modal", "2fa", "upload", "pix")          |
| `get_component`      | Props com tipo e obrigatoriedade, `cssImport`, `subcomponents`, `slots` e exemplo |
| `list_components`    | Catálogo por grupo                                                                |
| `get_tokens`         | Tokens `--sn-*` de qualquer um dos 8 temas                                        |
| `get_tailwind_setup` | Bridge Tailwind v4 (`@layer`, `@theme inline`, `@custom-variant` e `@utility`)    |
| `list_blocks`        | Telas prontas para partir delas em vez de montar do zero                          |
| `get_block`          | Código completo de uma tela, com ícones e CSS                                     |
| `create_theme`       | Tema a partir de uma cor, com contraste AA garantido                              |
| `validate_usage`     | Revisa TSX: imports, props obrigatórias, `data-density`, hex cru e `bg-[#...]`    |
| `get_guidelines`     | Regras de UI: layout, escala de espaço e tipo, estados, acessibilidade            |
| `review_ui`          | Revisa TSX ou CSS contra as regras de UI antes de entregar                        |

Todas as ferramentas anunciam `annotations` (`readOnlyHint`, `idempotentHint`). O servidor também expõe `prompts` prontos (`build-screen`, `setup-tailwind-v4`, `audit-accessibility`) e os recursos `sonido://guidelines`, `sonido://llms-full`, `sonido://tailwind`, `sonido://tokens`, `sonido://component/<Nome>` e `sonido://block/<bloco>`.

O servidor não tem dependências e lê o `registry.json` e o `tailwind.css` que vêm no pacote, com 100% dos 270 componentes documentados por JSDoc e exemplos testados.

## llms.txt

- [`/llms.txt`](https://juninmd.github.io/sonido/llms.txt): índice curto para colar no contexto.
- [`/llms-full.txt`](https://juninmd.github.io/sonido/llms-full.txt): todos os componentes com props e exemplos.

## Registry do shadcn

Cada componente e cada tela também sai no formato do registry do shadcn:

```bash
npx shadcn add https://juninmd.github.io/sonido/r/date-picker.json
npx shadcn add https://juninmd.github.io/sonido/r/block-dashboard.json
```

## Regras de UI no seu app

```bash
npx @juninmd/sonido rules --out AGENTS.md   # regras para o agente seguir
npx @juninmd/sonido lint src                # confere o código gerado
```

As regras cobrem layout com `Stack`/`Grid`/`Container`/`Section`, escala de espaço e tipo, estados obrigatórios (carregando, erro, vazio), alvos de toque e o que evitar (Card dentro de Card, `div` clicável, `transition: all`, larguras que vazam no celular). O `lint` checa as que dá para checar automaticamente.
