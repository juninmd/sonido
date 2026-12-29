# Temas e tokens

[← Documentação](../README.md)

![O mesmo card nos 10 temas](../../.github/assets/themes.png)

## Os 10 temas

| Tema             | Ativar                      | Base   |
| ---------------- | --------------------------- | ------ |
| Grafite (padrão) | nada, é o `:root`           | escuro |
| Alvorada         | `data-theme="light"`        | claro  |
| Hueco Mundo      | `data-theme="hueco-mundo"`  | escuro |
| Canto            | `data-theme="canto"`        | escuro |
| Orvalho          | `data-theme="canto-claro"`  | claro  |
| Drácula          | `data-theme="dracula"`      | escuro |
| Glass            | `data-theme="glass"`        | escuro |
| Aurora           | `data-theme="aurora"`       | escuro |
| Papel            | `data-theme="papel"`        | claro  |
| Papel Escuro     | `data-theme="papel-escuro"` | escuro |

```ts
document.documentElement.dataset.theme = "aurora";
```

Os ids (`light`, `canto-claro` etc.) são fixos; os nomes exibidos (Grafite, Alvorada, Orvalho) podem mudar sem quebrar nada.

Ou deixe o usuário escolher com a lavada circular do `ThemeSwitcher`:

```tsx
import { ThemeSwitcher } from "@juninmd/sonido";

<ThemeSwitcher value={tema} onChange={setTema} />;
```

A lista de temas está exportada como `SONIDO_THEMES`. Um tema também vale só para um trecho da página: use `.sn-theme-<id>` em qualquer elemento.

## Seguir o sistema

```ts
import { followSystemTheme } from "@juninmd/sonido";

followSystemTheme(); // escuro ou claro do Sonido conforme o sistema
followSystemTheme({ dark: "dracula", light: "canto-claro" });
```

A função devolve outra para parar de seguir.

## Tokens

Todo valor visual vem de uma variável `--sn-*`, definida nos 10 temas:

| Família   | Exemplos                                                                                     |
| --------- | -------------------------------------------------------------------------------------------- |
| Cor       | `--sn-color-bg`, `--sn-color-surface`, `--sn-color-text`, `--sn-color-accent`                |
| Espaço    | `--sn-space-1` a `--sn-space-8`, com meios-passos `-1-5` e `-2-5` para controles densos      |
| Tipo      | `--sn-text-xs` (13px), `--sn-text-sm` (15px), `--sn-text-lg` (18px), `--sn-font-display`     |
| Raio      | `--sn-radius-xs` a `--sn-radius-xl`, `--sn-radius-control`, `--sn-radius-pill`               |
| Sombra    | `--sn-shadow-card`, `--sn-shadow-lift`, `--sn-shadow-pop`                                    |
| Movimento | `--sn-dur-fast`, `--sn-dur`, `--sn-dur-slow`, `--sn-dur-data` (zeram com movimento reduzido) |

Em JS:

```ts
import { color, duration, space } from "@juninmd/sonido/tokens";
```

Só as variáveis, sem os componentes: `@juninmd/sonido/tokens.css`.

### Tipografia editorial

Os temas `papel` e `papel-escuro` usam uma tríade editorial com licença SIL OFL 1.1: **Instrument Sans** no texto e na interface (`--sn-font`), **Fraunces** nos títulos (`--sn-font-display`) e **JetBrains Mono** no código (`--sn-font-mono`). O pacote não embute arquivos de fonte; para usá-las, carregue-as opcionalmente no app:

```bash
npm install @fontsource-variable/instrument-sans @fontsource-variable/fraunces @fontsource-variable/jetbrains-mono
```

```ts
import "@fontsource-variable/instrument-sans";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/jetbrains-mono";
```

Sem esses pacotes, os tokens caem para as fontes do sistema (sans, serif e monospace). Os demais temas continuam com Inter, Bricolage Grotesque e a monospace do sistema.

### Cor com função

A cor diz o que o elemento faz: **índigo** é ação, **violeta** é foco, **aqua** é progresso e **dourado** é destaque. Os componentes com a prop `tone` usam o mesmo vocabulário: `accent`, `violet`, `aqua`, `gold`, `success`, `warning`, `danger`, `info` e `neutral`.

O gradiente de assinatura aparece só no botão principal, no progresso e no avatar. Controles pequenos (checkbox, switch, abas, paginação, chips) usam `--sn-color-accent-solid`, que passa 4,5:1 com `--sn-color-on-accent` em todos os temas.

## Tema da sua marca

```ts
import { createTheme, themeToCss } from "@juninmd/sonido/theme";

const tema = createTheme({ accent: "#0ea5e9", mode: "light" });
const css = themeToCss(tema, ':root[data-theme="marca"]');
```

`createTheme` ajusta as cores até todo par de texto e fundo passar no contraste AA. Também estão exportados `contrastRatio` e `ensureContrast`.

Sem código:

- **CLI:** `npx @juninmd/sonido theme "#0ea5e9" --mode light --name marca --out src/marca.css`
- **Na documentação:** o [`ThemeGenerator`](https://juninmd.github.io/sonido/componentes/theme-generator/) e o [`ThemeEditor`](https://juninmd.github.io/sonido/componentes/theme-editor/) mostram o contraste de cada par na tela e copiam o CSS.
- **Ao vivo no site:** em [Temas](https://juninmd.github.io/sonido/temas/), o `ThemeEditor` aplica cores, raio e fonte de títulos em todas as páginas, guarda o tema em `localStorage` e o remove ao escolher um tema do cabeçalho ou usar "Voltar aos temas do site".

## Figma

`@juninmd/sonido/tokens.json` está no formato [W3C DTCG](https://design-tokens.github.io/community-group/format/), com um conjunto por tema. Importe no Tokens Studio ou converta com o Style Dictionary.

```bash
npx @juninmd/sonido tokens --format dtcg --out tokens.json
```

## Tailwind v4

```css
/* A ordem das camadas vem primeiro: o Sonido fica entre o preflight e as utilities. */
@layer theme, base, sonido.tokens, sonido.base, sonido.components, sonido.motion, components, utilities;
@import "tailwindcss";
@import "@juninmd/sonido/styles.css";
@import "@juninmd/sonido/tailwind.css";
```

Sem a linha de `@layer`, o preflight do Tailwind zera botões e campos do Sonido (se o `styles.css` vier antes do `tailwindcss`) ou as utilities deixam de sobrescrever as classes `sn-` (se vier depois). Não importe o `styles.css` no JS quando usar este arquivo.

Libera `bg-sn-surface`, `text-sn-text-dim`, `rounded-sn`, `shadow-sn-card`, `font-sn-display` e as outras classes. Elas apontam para as variáveis `--sn-*`, então trocam junto com o `data-theme`.

### `className`, `data-slot` e atributos HTML

Como no shadcn/ui, todo componente do Sonido:

- expõe `data-slot="nome-do-componente"` no elemento raiz (partes usam `card-header`, `dialog-title`...), para estilizar de fora com `[data-slot=card] { ... }` ou `group-data-[slot=card]:...`;
- aceita `className` e o junta às classes `sn-`; com a ordem de camadas acima, uma utility como `p-8` ou `bg-red-500` vence;
- repassa os demais atributos HTML (`id`, `aria-*`, `data-*`, handlers) para a raiz.

O `data-slot` e as classes `sn-` não mudam com o tema.
