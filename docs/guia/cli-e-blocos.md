# Telas prontas e CLI

[← Documentação](../README.md)

![Telas prontas do Sonido](../../.github/assets/blocks.png)

## A CLI

A CLI não tem dependências e roda com `npx`:

```bash
npx @juninmd/sonido <comando> [opções]
```

| Comando           | O que faz                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------------- |
| `create <pasta>`  | App completo (Vite + React + TS) com casca responsiva, rotas e todas as telas                  |
| `init`            | Cria `src/sonido.tsx` (provider, estilos, tema) e o `components.json`                          |
| `add <nome...>`   | Copia telas prontas ou componentes, com as dependências. O código vira seu                     |
| `list`            | Lista as telas e os componentes disponíveis                                                    |
| `theme <#hex>`    | Gera um tema com contraste AA a partir da cor da marca                                         |
| `tokens`          | Exporta os tokens (`--format dtcg`, `tailwind` ou `css`)                                       |
| `mcp`             | Inicia o servidor MCP para agentes de IA                                                       |
| `lint [pasta...]` | Confere a UI: espaço fora da escala, texto abaixo de 13px, `transition: all`, botão sem `type` |
| `rules`           | Imprime as regras de UI para colar no `AGENTS.md` ou `CLAUDE.md` do seu app                    |

Opções comuns:

| Opção                | Para quê                                                   |
| -------------------- | ---------------------------------------------------------- |
| `--theme <id>`       | Tema inicial do `create`/`init`: um dos 10 temas ou `auto` |
| `--locale <id>`      | Idioma do `create`/`init`: `pt-BR`, `en-US` ou `es`        |
| `--title <texto>`    | Nome do app na barra lateral (`create`)                    |
| `--dir <pasta>`      | Pasta de destino                                           |
| `--force`            | Sobrescreve arquivos que já existem                        |
| `--out <arquivo>`    | Grava em arquivo em vez de imprimir                        |
| `--json`, `--strict` | `lint`: saída em JSON; avisos também falham                |

### Exemplos

```bash
npx @juninmd/sonido create meu-app --theme auto --locale en-US
npx @juninmd/sonido add app-shell                 # só a casca: barra lateral, gaveta no celular, barra do topo
npx @juninmd/sonido add dashboard login           # telas em src/blocks
npx @juninmd/sonido add button dialog             # componentes em components/ui
npx @juninmd/sonido theme "#0ea5e9" --mode light  # tema da marca
npx @juninmd/sonido tokens --format tailwind --out src/sonido-tailwind.css
npx @juninmd/sonido lint src --strict             # use no CI do seu app
npx @juninmd/sonido diff                          # o que mudou no pacote desde o seu add
npx @juninmd/sonido update                        # atualiza o que você não editou
```

### `sonido.lock.json`

O `add` grava a versão e um hash de cada arquivo copiado. O `diff` compara cada arquivo com o que o pacote gera hoje e diz se há atualização, se você editou ou se o arquivo foi copiado antes do lock (nesse caso não há como saber). O `update` só sobrescreve o que você não editou; `--force` sobrescreve também os editados. Componentes copiados com `--dir` guardam a pasta no lock, e `diff` e `update` continuam nela. Versione o arquivo junto com o código.

### `components.json`

Criado pelo `init`. Define onde os componentes copiados ficam (`aliases`), o prefixo das classes (`prefix`) e se o código sai em TypeScript (`tsx`).

## Telas prontas

| Tela                | O que tem                                                                                       |
| ------------------- | ----------------------------------------------------------------------------------------------- |
| `app-shell`         | Barra lateral, barra do topo e conteúdo: aberta no desktop, ícones no tablet, gaveta no celular |
| `dashboard`         | Indicadores, receita por dia, tendência e últimos pedidos, com estados de carregando e erro     |
| `customers`         | Busca sem acento, filtro por plano, tabela ordenável, paginação e estado vazio                  |
| `checkout-pix`      | 3 passos: nome e CPF validado, cobrança Pix (BR Code com CRC16) e confirmação                   |
| `pricing`           | Planos com ciclo mensal ou anual, desconto e plano em destaque                                  |
| `settings`          | Perfil, notificações, aparência com os 10 temas e exclusão de conta com confirmação             |
| `login`             | Validação no envio, lembrar de mim, esqueci a senha e carregamento no botão                     |
| `not-found`         | Página 404 com o endereço procurado e dois caminhos de volta                                    |
| `data-table-recipe` | Busca, filtros, colunas visíveis, seleção em lote e paginação com `useDataTable`                |

As telas só usam componentes e tokens do Sonido, então seguem o tema, o idioma e o RTL. Cada uma passa pelo axe nos 10 temas e tem [captura no desktop e no celular](../blocos.md).

Também saem pelo registry do shadcn e pelo MCP:

```bash
npx shadcn add https://juninmd.github.io/sonido/r/block-dashboard.json
```
