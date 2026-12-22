---

name: sonido-ui-review
description: Revisa tela, bloco, história ou componente do Sonido contra as regras de UI (layout sem buracos, escala de espaço e tipo, estados, acessibilidade, movimento, sem enfeite) e corrige antes de entregar. Use ao criar ou mudar qualquer UI, ou quando pedirem "revisar a UI".
---

# Revisão de UI do Sonido

As regras completas estão em `cli/ui-rules.md` (as mesmas do `sonido rules`, do `llms.txt` e da ferramenta MCP `get_guidelines`). Esta skill é o roteiro para conferir uma mudança antes de abrir PR.

## 1. Checagem automática

```bash
node cli/sonido.mjs lint src blocks   # regras de UI no código (erros quebram)
npm run audit:ds                      # inclui o lint nos componentes, blocos e exemplos das histórias
npm run build:docs && npm run test:layout   # sem rolagem lateral, texto >= 13px e alvos >= 24px em 390, 768 e 1280px
```

Erro não se desliga: corrija. Só use `/* sonido-lint-ignore: motivo */` para geometria real (espaço reservado para um botão dentro do campo, tamanho de emoji) e escreva o motivo.

## 2. Olhar a tela

Abra cada história ou bloco tocado em 390px e 1280px, no tema `dark` e `light`. Confira, um por um:

- **Layout:** nada vaza para o lado; nenhuma coluna espremida; nenhum buraco grande sem motivo; cartões da mesma linha com a mesma altura; texto corrido até 65ch.
- **Espaço:** só tokens (`gap="sm|md|lg|xl"`, `var(--sn-space-*)`); o mesmo espaço entre irmãos do mesmo tipo.
- **Tipo:** 3 tamanhos no corpo (13, 15, 18px); hierarquia por peso e cor; nada em CAIXA ALTA espaçada; números com `tabular-nums`.
- **Hierarquia:** a seção começa no título; uma ação primária por seção; estado (`Badge`) ao lado do título, nunca acima; sem numeração decorativa.
- **Estados:** carregando, erro (com "Tentar de novo") e vazio (com a ação para sair dele) existem e foram vistos; desabilitado é visível.
- **Acessibilidade:** foco visível em tudo que é clicável; ordem de tabulação lógica; `aria-label` em botão só de ícone; contraste AA nos 8 temas (`npm run a11y:report`).
- **Movimento:** 140 a 240ms com `--sn-ease`; dados com `--sn-dur-data`; nada de `transition: all`; com movimento reduzido tudo para.
- **Texto:** em pt-BR, direto, sem travessão (—) e sem adjetivo vazio; botão diz a ação.

## 3. Exemplos da documentação

O exemplo `code` de cada história vira o catálogo dos agentes (`llms-full.txt` e MCP). Ele precisa ser o jeito certo de usar:

- Layout com `Stack`, `Grid`, `Container` e `Section`; texto auxiliar com `Text`. Sem `div` com `display: flex` e `gap` em px.
- Dados reais e plausíveis em pt-BR; nada de rótulos internos em inglês ("dirty", "clear").
- Ícones pelo nome certo (`<Icon name={i} />`, não `name="i"`).

## 4. Entregar

Descreva no PR o que mudou na tela e anexe antes e depois em 390px e 1280px.

Se a mudança altera o visual de propósito, o job `visual` (semanal ou sob demanda, não roda no PR) falha até as imagens de referência serem refeitas: dispare `gh workflow run visual-update.yml --ref <branch>` e o workflow regenera `visual/__screenshots__` no ambiente do CI.
