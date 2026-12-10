# PR: o tipo do campo agora pede o teclado certo

## Fontes pesquisadas

- MDN, elemento `<input>`: `inputmode` é a dica global de configuração do teclado virtual
  (valores `none/text/tel/url/email/numeric/decimal/search`); `type="search"` mostra ícone
  de busca em vez da tecla Enter em teclados dinâmicos; `autocomplete` liga o
  preenchimento do navegador e é válido para tipos textuais.
  <https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input>
- WCAG 2.2, 1.3.5 Identify Input Purpose (AA): o propósito de cada campo que coleta
  informação do usuário deve ser programaticamente determinável (os tokens de
  `autocomplete`: email, tel, url...). <https://www.w3.org/TR/WCAG22/#identify-input-purpose>
- WCAG 2.2, 3.3.8 Accessible Authentication (Minimum) (AA): o InputOTP já declara
  `autocomplete="one-time-code"` + `inputmode="numeric"` (auditado, sem mudança).

## Estado medido antes

Auditoria dos campos (`inputMode`/`enterKeyHint`/`autoComplete` nos tsx):

- Já bons: `NumberInput` (decimal + off), `InputOTP` (numeric + one-time-code),
  `MaskedField` (numeric + mapa por máscara), `TimePicker`/`OmniSearch`/`Combobox` (off).
- Faltando tudo: `TextField` (nenhum default; quem usa `type="email"` recebia teclado
  genérico e autocomplete nenhum), `SearchField` (type=search sem inputmode/enterkeyhint),
  `OmniSearch` (idem), `TimePicker` (sem inputmode numérico para o HH:MM digitado).

## Decisão

Defaults derivados do tipo, sempre vencíveis pelo consumidor (o `rest` vem depois):

| campo       | type   | inputmode | enterkeyhint | autocomplete    |
| ----------- | ------ | --------- | ------------ | --------------- |
| TextField   | email  | email     | -            | email           |
| TextField   | tel    | tel       | -            | tel             |
| TextField   | url    | url       | -            | url             |
| TextField   | search | search    | search       | -               |
| TextField   | number | decimal   | -            | -               |
| SearchField | search | search    | search       | (do consumidor) |
| OmniSearch  | search | search    | search       | off (já tinha)  |
| TimePicker  | text   | numeric   | -            | off (já tinha)  |

`password` ficou de fora de propósito: `current-password` vs `new-password` depende do
fluxo (login vs cadastro), e chutar errado atrapalha o gerenciador de senhas.

## Verificação

`src/test/forms-input-hints.test.tsx` (7 casos): derivação por tipo no TextField,
override do consumidor vence, sem type nada muda, SearchField/OmniSearch com teclado de
busca, TimePicker numérico. `npm run check`, `build` e `size` verdes.

## Prints (antes/depois, 320/390/1280)

Os campos em si não mudam de cara (a dica é para o teclado virtual do aparelho); as
capturas mostram os mesmos campos sem regressão visual, e a tabela de atributos vem dos
testes acima sobre os componentes reais:

- `antes-320.png`, `antes-390.png`, `antes-1280.png`
- `depois-320.png`, `depois-390.png`, `depois-1280.png`
