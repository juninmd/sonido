# Homologação

Rodada em 10/12/2026, no Windows 11, sobre o código deste PR. A regressão visual e o app em contêiner rodam no CI (Linux).

| Verificação                                                | Resultado                                                |
| ---------------------------------------------------------- | -------------------------------------------------------- |
| Lint, tipos e auditoria do design system (`npm run check`) | sem erros                                                |
| Testes (Vitest)                                            | 1215 de 1215                                             |
| Layout de 320 a 3440px (todas as histórias)                | 272 de 272                                               |
| axe-core nos 8 temas                                       | 2072 verificações, nenhuma violação                      |
| Orçamento de tamanho                                       | dentro dos limites                                       |
| App criado do zero com `sonido create`                     | tipado, construído, sem achados no lint, 22 de 22 testes |
| `sonido add` de componentes novos em projeto limpo         | nenhum import quebrado                                   |
| Servidor MCP                                               | responde a `initialize` e lista 11 ferramentas           |
| Pacote npm (`npm pack`)                                    | sem testes, capturas ou arquivos de ambiente             |
| QR Code com leitor independente (OpenCV)                   | 141 textos, versões 1 a 15                               |
| `VideoPlayer` no navegador                                 | toca, pausa e responde ao atalho de mudo                 |

## Revisão do código novo

Duas revisões independentes apontaram 24 problemas, todos tratados antes do merge. Os principais:

- O botão de parar a resposta podia enviar o rascunho.
- Segurar para confirmar pedia confirmação de novo no toque.
- Cronograma sem tarefas, endereço cortado e JSON com referência circular derrubavam a tela.
- Contagem com data inválida disparava o fim.
- Com vários vídeos, o teclado controlava o player errado.
- A preferência de movimento da biblioteca não valia nas animações em canvas.

Testes de regressão em `src/test/regressions.test.tsx`.

## Limites conhecidos

- O `DateInput` preenchido pela metade só é limpo de fora trocando a `key` (documentado na prop).
- A refração do `LiquidGlass` existe só no Chromium; nos outros navegadores fica o vidro fosco.
- `tar`, `glob` e `minimatch` embutidos no `npm` usado no release seguem com alerta até o `npm` publicar correção (ver PR 193).
