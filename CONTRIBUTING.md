# Contribuindo com o Sonido

Obrigado por querer ajudar! Bugs, componentes, temas, traduções e documentação são bem-vindos. Este guia mostra como preparar o ambiente, as convenções do projeto e o caminho até o merge.

Ao participar, você concorda com o [Código de Conduta](CODE_OF_CONDUCT.md).

## Sumário

- [Antes de começar](#antes-de-começar)
- [Ambiente](#ambiente)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Criando ou mudando um componente](#criando-ou-mudando-um-componente)
- [Convenções](#convenções)
- [Testes e verificações](#testes-e-verificações)
- [Commits](#commits)
- [Pull requests](#pull-requests)
- [Releases](#releases)

## Antes de começar

- **Bug?** Procure nas [issues](https://github.com/juninmd/sonido/issues) e, se não houver, [abra uma](https://github.com/juninmd/sonido/issues/new/choose) com o passo a passo para reproduzir.
- **Componente ou mudança grande?** Abra uma issue de proposta antes do código. Assim combinamos a API e evitamos retrabalho.
- **Correção pequena** (texto, documentação, bug óbvio)? Pode ir direto para o PR.

## Ambiente

Requisitos: **Node 20+** (o CI usa o 22) e npm.

```bash
git clone https://github.com/juninmd/sonido && cd sonido
npm install
npm run dev        # Storybook em http://localhost:6006
```

| Objetivo                       | Comando                                             |
| ------------------------------ | --------------------------------------------------- |
| Tudo que o CI roda no PR       | `npm run check` (lint, tipos, auditoria, testes)    |
| Corrigir lint e formatação     | `npm run lint:fix`                                  |
| Testes em modo watch           | `npm run test:watch`                                |
| Build do pacote                | `npm run build`                                     |
| Build da documentação          | `npm run build:docs`                                |
| Acessibilidade (axe × 8 temas) | `npm run a11y:report` (depois do `build:docs`)      |
| Regressão visual               | `npm run test:visual` (depois do `build:docs`)      |
| Layout de 320 a 1280px         | `npm run test:layout` (depois do `build:docs`)      |
| App do zero, ponta a ponta     | `npm run test:app`                                  |
| CLI local                      | `node cli/sonido.mjs <comando>` (depois do `build`) |
| Servidor MCP local             | `npm run mcp` (depois do `build`)                   |

## Estrutura do repositório

```text
src/
  components/<Nome>/   <Nome>.tsx, <Nome>.css e index.ts
  tokens/              tokens --sn-* dos 8 temas (CSS) e o espelho em JS
  stories/             uma história por componente, com editor ao vivo
  utils/               utilitários exportados (tema, Brasil, movimento...)
  test/                testes Vitest
blocks/                telas prontas copiadas pela CLI
cli/                   CLI sonido (create, add, theme, lint...) e as regras de UI
mcp/                   servidor MCP para agentes
templates/app/         modelo do `sonido create`
scripts/               auditoria, registry, tokens, tamanho, a11y
visual/ e2e/           testes Playwright (visual, layout e app completo)
docs/                  guias e relatórios
```

## Criando ou mudando um componente

1. Crie `src/components/<Nome>/` com `<Nome>.tsx`, `<Nome>.css` e `index.ts`.
2. Exporte em `src/index.ts`, em ordem alfabética.
3. Escreva a história em `src/stories/<Nome>.stories.tsx`. A constante `code` é o exemplo do editor ao vivo e do botão **Copiar código**, e os testes montam esse exemplo. A auditoria falha sem história.
4. Documente as props com JSDoc: elas viram a resposta do `get_component` no servidor MCP.
5. Rode `npm run check` e confira o componente nos 8 temas e no celular no Storybook.

Se você usa o Claude Code, as skills em `.claude/skills/` (`sonido-component`, `sonido-audit`, `sonido-a11y` e `sonido-ui-review`) seguem este mesmo roteiro.

## Convenções

**CSS**

- Classes com prefixo `sn-`. Sem Tailwind e sem CSS-in-JS dentro da biblioteca.
- Cor, raio, espaço, sombra e duração sempre de tokens `--sn-*`. Todo token novo precisa de valor nos 8 temas.
- Propriedades lógicas (`inset-inline-*`, `padding-inline-*`) para funcionar em RTL.

**Acessibilidade (WCAG 2.2 AA)**

- Contraste verificado com axe nos 8 temas.
- `<button type="button">`, foco visível, alvos de 44px no toque, nada interativo dentro de interativo.
- Textos internos vêm de `useSonido().messages`, nunca de string fixa.

**Movimento**

- Animação só sob `prefers-reduced-motion: no-preference` ou com os tokens `--sn-dur-*`.
- Canvas via `useCanvasLoop`.

**API**

- A prop `tone` usa o vocabulário comum: `accent`, `violet`, `aqua`, `gold`, `success`, `warning`, `danger`, `info`, `neutral`.
- Componente de dados aceita `loading`, `error` e `onRetry` e mostra o vazio com `DataState`.
- Renomear uma prop ou valor mantém o antigo como alias obsoleto até a próxima versão maior.

**UI**

Leia [`cli/ui-rules.md`](cli/ui-rules.md) antes de mexer em qualquer tela: layout com `Stack`/`Grid`/`Container`/`Section`, espaço só da escala, corpo em 3 tamanhos e nada abaixo de 13px, sem Card dentro de Card e uma ação primária por seção.

## Testes e verificações

`npm run check` precisa passar antes do push. No PR, o CI roda o commitlint e o `npm run check`. Build, orçamento de tamanho, regressão visual e app de ponta a ponta rodam às segundas ou sob demanda (`gh workflow run ci.yml --ref <branch>`).

- **Nunca desative ou pule um teste** para o CI passar.
- `biome-ignore` só com motivo concreto no comentário.
- **Imagens de referência visual** são geradas no CI, na imagem oficial do Playwright. Se a mudança altera o visual de propósito, dispare `gh workflow run visual-update.yml --ref <branch>`: ele faz o commit das imagens na branch e roda o CI de novo.
- **Ao subir o `@playwright/test`**, suba junto a tag da imagem `mcr.microsoft.com/playwright:vX.Y.Z-noble` em `.github/workflows/ci.yml` (jobs `visual` e `app`) e em `visual-update.yml`. Com versões diferentes, o Chromium esperado não existe na imagem e todos os testes Playwright falham. A imagem nova pode trazer outras fontes do sistema (o `--sn-font-mono` usa a monospace do sistema), então confira o job `visual` e, se só a fonte mudou, regenere com o workflow `visual-update.yml`.

## Commits

Usamos [Conventional Commits](https://www.conventionalcommits.org/pt-br/), validados pelo commitlint no hook `commit-msg` e no CI. O tipo do commit decide a versão:

| Commit                                  | Versão gerada |
| --------------------------------------- | ------------- |
| `fix(button): foco no Safari`           | patch         |
| `feat(toast): ação desfazer`            | minor         |
| `feat!: remove a prop variant antiga`   | major         |
| `docs:`, `test:`, `chore:`, `refactor:` | nenhuma       |

## Pull requests

1. Crie uma branch a partir da `main`.
2. Faça commits semânticos e pequenos.
3. Abra o PR preenchendo o modelo. Mudanças visuais precisam de **captura de antes e depois**.
4. Espere o CI verde e a revisão.

## Releases

O mantenedor dispara o workflow `publish.yml`. A partir dos commits na `main`, o [semantic-release](https://github.com/semantic-release/semantic-release) calcula a versão, atualiza o [CHANGELOG](CHANGELOG.md), publica no npm e cria a release no GitHub. A documentação é publicada no GitHub Pages pelo workflow `docs.yml`, às segundas ou sob demanda.
