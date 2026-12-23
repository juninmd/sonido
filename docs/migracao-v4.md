# Migrar para o Sonido 4 (linguagem "Sinal")

O 4.0 troca a identidade visual. A API dos componentes (nomes e props) não muda; mudam valores de token e três tokens saem.

## O que muda na tela

| Antes (3.x)                                                    | Depois (4.0)                                                                                |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Ação primária branca no escuro, preta no claro                 | Ação primária lilás (`--sn-color-btn-primary-bg`) com texto tinta; no claro, com borda roxa |
| `--sn-color-accent` no escuro = cor do texto                   | Lilás `oklch(80% 0.13 302)` (`#cda9ff`); no claro continua tinta                            |
| Assinatura (progresso, Sparkline `signature`) em tons de cinza | Azul → lilás → rosa; tons mais fundos no claro                                              |
| Botão, abas em pílula e SegmentedControl em pílula             | Cantos de 10px (`--sn-radius-button`); pílula fica para chips, badges e avatares            |
| Raios 6 / 10 / 12 / 20 / 24 / 32px                             | 4 / 8 / 10 / 14 / 18 / 24px, iguais nos 8 temas                                             |
| Títulos em Plus Jakarta Sans, peso 500                         | Bricolage Grotesque, peso 650 a 700, tracking `--sn-tracking-display`                       |
| Anel de foco branco/preto com halo                             | Anel de 2px na cor do fundo + 2px lilás (escuro) ou roxo (claro)                            |

## Tokens removidos

- `--sn-color-btn-shine` e `--sn-shadow-glow`: estavam sem efeito desde o visual plano. Apague qualquer uso.

## Tokens novos

- `--sn-radius-button` (10px): raio de Button, abas em pílula e SegmentedControl. Para voltar à pílula num app: `:root { --sn-radius-button: var(--sn-radius-pill); }`.
- `--sn-tracking-display` (-0.035em): espaçamento dos títulos.
- `--sn-space-5-5` (32px): passo que faltava entre 24 e 40px.
- `radius.button` em `@juninmd/sonido/tokens`. `radius.xl` passa de 28 para 24 (o valor em TS estava diferente do CSS).

## Passo a passo num app que usa o Sonido

1. `npm install @juninmd/sonido@4 @fontsource-variable/bricolage-grotesque`
2. Importe a fonte junto das outras: `import "@fontsource-variable/bricolage-grotesque";` (sem ela, os títulos caem para Plus Jakarta Sans e depois para a fonte do sistema).
3. `grep -rn "btn-shine\|shadow-glow" src` e apague o que achar.
4. Se o app comparava `--sn-color-accent` com a cor do texto, ou usava o accent como cor de texto corrido no escuro, troque por `--sn-color-text`: lilás é cor de ação, não de parágrafo.
5. Confira as telas com botão primário em cima de fundo roxo ou lilás próprio do app: o contraste continua AA nos tokens, mas cores fixas do app podem brigar com o lilás.
6. Se o app tem tema próprio por cima do Sonido, ele continua mandando: só os valores herdados mudam.
