# Sonido com Tailwind CSS v4

O pacote exporta `@juninmd/sonido/tailwind.css` gerado a partir de `src/tokens/tokens.css`. Ele usa `@theme inline`, `@custom-variant`, `@utility` e declaração explícita de `@layer` do Tailwind v4 para preservar `var(--sn-*)` em runtime nos 8 temas e em todos os modos de densidade.

## Ordem de importação

```css
@import "tailwindcss";
@import "@juninmd/sonido/styles.css";
@import "@juninmd/sonido/tailwind.css";
```

A linha de cascata declarada no arquivo (`@layer theme, base, sonido.tokens, sonido.base, sonido.components, sonido.motion, components, utilities;`) garante que utilitários do Tailwind v4 vençam componentes do Sonido quando você precisa ajustar um detalhe pontual sem `!important`.

Se importar apenas componentes avulsos, troque `styles.css` por `@juninmd/sonido/css/base.css` + os arquivos `./css/<Componente>.css` usados.

## Tokens em `@theme inline`

Todos os valores apontam para `var(--sn-*)` em tempo de execução, mudando automaticamente quando `<html data-theme="...">` ou `data-density="..."` alternam:

| Grupo Tailwind v4          | Exemplos de classes                                                             | Origem `--sn-*`                                                              |
| -------------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `--color-sn-*`             | `bg-sn-surface`, `text-sn-text-dim`, `border-sn-border`, `bg-sn-btn-primary-bg` | `--sn-color-*`                                                               |
| `--spacing-sn-*`           | `p-sn-4`, `gap-sn-3`, `px-sn-gutter`, `p-sn-card-pad`, `h-sn-control`           | `--sn-space-*`, `--sn-gutter`, `--sn-card-pad`, `--sn-control-h`, `--sn-hit` |
| `--radius-sn*`             | `rounded-sn`, `rounded-sn-control`, `rounded-sn-pill`                           | `--sn-radius*`                                                               |
| `--shadow-sn-*`            | `shadow-sn-card`, `shadow-sn-pop`, `shadow-sn-lift`, `shadow-sn-glow`           | `--sn-shadow-*`                                                              |
| `--font-sn*`               | `font-sn`, `font-sn-display`, `font-sn-mono`                                    | `--sn-font*`                                                                 |
| `--text-sn-*`              | `text-sn-xs`, `text-sn-sm`, `text-sn-display`                                   | `--sn-text-*`                                                                |
| `--container-sn-*`         | `max-w-sn-sm`, `max-w-sn-md`, `max-w-sn-lg`                                     | `--sn-container-*`                                                           |
| `--blur-sn` / `--ease-sn*` | `backdrop-blur-sn`, `ease-sn`, `ease-sn-spring`                                 | `--sn-blur`, `--sn-ease*`                                                    |

## Variantes (`@custom-variant`) e helpers (`@utility`)

- **Modo claro e escuro:** `dark:` casa os temas escuros (`dark`, `hueco-mundo`, `canto`, `dracula`, `glass`, `aurora`) e `sn-light:` casa os temas claros (`light`, `canto-claro`).
- **Temas específicos:** `sn-theme-aurora:`, `sn-theme-glass:`, `sn-theme-canto:`, `sn-theme-canto-claro:`, `sn-theme-dracula:`, `sn-theme-hueco-mundo:`.
- **Densidade:** `sn-compact:` (`data-density="compact"`) e `sn-spacious:` (`data-density="spacious"`).
- **Utilitários prontos:** `sn-focus-ring`, `sn-glass-surface`, `sn-measure` e `sn-tabular`.

## Exemplo combinado sem cores fixas

```tsx
import { Button, Card } from "@juninmd/sonido";

export function ResumoAssinatura() {
  return (
    <Card className="p-sn-card-pad max-w-sn-md sn-glass-surface sn-compact:p-sn-3">
      <h2 className="font-sn-display text-sn-xl text-sn-text">Plano Pro</h2>
      <p className="text-sn-sm text-sn-text-dim sn-measure sn-tabular">
        Cobrança mensal com tokens dinâmicos nos 8 temas.
      </p>
      <Button className="sn-focus-ring sn-theme-aurora:rounded-sn-pill">Ativar</Button>
    </Card>
  );
}
```
