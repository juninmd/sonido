# Qualidade

[← Documentação](../README.md)

Lint, tipos, auditoria e testes rodam no CI a cada PR com código. Build, tamanho, regressão visual e o app gerado rodam uma vez por semana e sob demanda. Nada é desligado para o CI passar.

| Verificação                | Como                                                                                                    | Comando               |
| -------------------------- | ------------------------------------------------------------------------------------------------------- | --------------------- |
| Lint e formatação          | Biome                                                                                                   | `npm run lint`        |
| Tipos                      | TypeScript estrito                                                                                      | `npm run typecheck`   |
| Auditoria do design system | Prefixo `sn-`, tokens nos 10 temas, exports, histórias, cor crua, botão sem `type`, animação sem guarda | `npm run audit:ds`    |
| Testes                     | Vitest monta **todos** os exemplos da documentação, além dos testes de cada componente                  | `npm test`            |
| Tamanho                    | Orçamento em gzip; importar só o `Button` custa 7,3 kB de JS + 9,4 kB de CSS                            | `npm run size`        |
| Acessibilidade             | axe em todos os exemplos nos 10 temas ([relatório](../a11y.md))                                         | `npm run a11y:report` |
| Regressão visual           | Capturas de cada componente comparadas com Playwright                                                   | `npm run test:visual` |
| Layout responsivo          | Toda história em 320, 390, 768, 1024 e 1280px: sem rolagem lateral, texto ≥ 13px, alvo ≥ 24px           | `npm run test:layout` |
| App de ponta a ponta       | Empacota a lib, cria um app com `sonido create` e testa as rotas em 12 larguras e 7 aparelhos           | `npm run test:app`    |
| Commits                    | Conventional Commits validados pelo commitlint                                                          | hook `commit-msg`     |

## Acessibilidade (WCAG 2.2 AA)

- Contraste verificado com axe nos 10 temas, incluindo os temas gerados por `createTheme`.
- Navegação completa por teclado, foco visível e devolvido ao gatilho ao fechar camadas.
- Alvos de 40px com mouse e 44px no toque; nada clicável abaixo de 24px.
- Nada interativo dentro de interativo, `<button type="button">` sempre.
- Movimento desliga com `prefers-reduced-motion`: os tokens de duração zeram e as cenas em canvas param.

## Regressão visual

As imagens de referência são geradas no CI, na imagem oficial do Playwright, para a renderização ser sempre a mesma. Para atualizá-las, dispare `gh workflow run visual-update.yml --ref <branch>`.
