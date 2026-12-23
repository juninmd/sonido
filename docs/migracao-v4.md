# Migrar para o Sonido 4

O 4.0 troca a forma e a tipografia. As cores de ação continuam as mesmas do 3.x; só a assinatura ganha lilás. A API dos componentes (nomes e props) não muda; mudam valores de token e dois tokens saem.

## O que muda na tela

| Antes (3.x)                                                                                        | Depois (4.0)                                                                     |
| -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Botão, abas em pílula e SegmentedControl em pílula                                                 | Cantos de 10px (`--sn-radius-button`); pílula fica para chips, badges e avatares |
| Raios 6 / 10 / 12 / 20 / 24 / 32px                                                                 | 4 / 8 / 10 / 14 / 18 / 24px, iguais nos 8 temas                                  |
| Assinatura (`--sn-sig-*`: Sparkline e ProgressRing `signature`, texto em degradê) em tons de cinza | Azul → lilás → rosa, só nesses detalhes; botões e accent não mudam               |
| Títulos em Plus Jakarta Sans, peso 500                                                             | Bricolage Grotesque, peso 650 a 700, tracking `--sn-tracking-display`            |
| `--sn-text-xl` e `--sn-text-display` menores                                                       | Escala de título maior: até 2.25rem e 4rem                                       |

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
4. Confira telas com layout justo em volta de botões e títulos: os raios menores e os títulos maiores mudam um pouco as medidas.
5. Se o app tem tema próprio por cima do Sonido, ele continua mandando: só os valores herdados mudam.
