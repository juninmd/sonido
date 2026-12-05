# Decisões e trade-offs

Volta: [índice](README.md) · [visão geral](../SYSTEM_DESIGN.md)

| Decisão                                                                      | Por quê                                                             | Custo                                                            |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------- |
| CSS próprio `sn-*` + `@layer`, sem Tailwind nem CSS-in-JS                    | Zero runtime, funciona em qualquer app, ordem de cascata previsível | Mais CSS para manter; integração Tailwind exige declarar camadas |
| Tokens `--sn-*` como fonte única, exportados para DTCG e Tailwind            | Figma, Tailwind e temas vêm do mesmo arquivo                        | Parser próprio de `tokens.css` (`build-tokens.mjs`)              |
| 8 temas por `data-theme`, dark como padrão                                   | Temas dos apps de origem (canto, hueco-mundo etc.) viram skins      | Todo token novo exige 8 valores; matriz axe × 8 temas            |
| Contrato shadcn (`data-slot`, `className`, `...rest`) sem depender do shadcn | Familiar para quem usa shadcn e Tailwind                            | Teste de contrato em todo componente; exceções documentadas      |
| Histórias como fonte do catálogo de IA                                       | Exemplo testado, sem docs duplicadas                                | Props sem JSDoc ficam sem descrição no MCP                       |
| Baselines visuais só no CI (imagem do Playwright)                            | Evita diferenças de fonte e antialias locais                        | Atualizar exige commit `[visual:update]` e esperar               |
| semantic-release com commitlint                                              | Versão e changelog sem passo manual                                 | Mensagem de commit mal escrita gera versão errada                |
| CLI e MCP sem dependências                                                   | Instalação leve via `npx`                                           | Menos conveniência de libs prontas                               |
| `sonido add` copia o código para o app                                       | O usuário é dono do código (modelo shadcn)                          | Atualizações não chegam sozinhas                                 |
| Pacote ESM com `"use client"`                                                | Compatível com Next App Router                                      | Sem entrada de servidor                                          |
| Textos via `SonidoProvider`, propriedades lógicas                            | pt/en/es e RTL sem fork                                             | Cuidado extra em todo componente                                 |

Histórico de releases: [CHANGELOG.md](../../CHANGELOG.md).
