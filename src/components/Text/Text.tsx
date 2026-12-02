import { type CSSProperties, type ElementType, forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./Text.css";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** Tamanho da escala do corpo: `xs` 13px (legenda, mínimo legível), `sm` 15px (padrão), `lg` 18px. */
  size?: "xs" | "sm" | "lg";
  /** `default` texto principal, `dim` secundário, `faint` dica, `inherit` herda a cor do pai, ou um tom semântico. */
  tone?: "default" | "dim" | "faint" | "inherit" | "accent" | "success" | "warning" | "danger";
  /** Peso: `regular` 400, `medium` 500, `strong` 600. Hierarquia vem do peso e da cor, não de tamanhos novos. */
  weight?: "regular" | "medium" | "strong";
  /** Números com largura fixa (preços, tempos, contagens) sem trocar de fonte. */
  numeric?: boolean;
  /** Corta em uma linha com reticências. */
  truncate?: boolean;
  /** Corta após N linhas com reticências (1 a 6). Não combine com `truncate`. */
  lines?: number;
  /** `anywhere` quebra palavras longas (URL, código, e-mail) em qualquer ponto em vez de vazar. */
  wrap?: "anywhere";
  /** Elemento: `span` (padrão), `p`, `div`, `label`, `small`... */
  as?: ElementType;
  children?: ReactNode;
}

/**
 * Texto do corpo na escala de 3 tamanhos do Sonido. Use no lugar de `style={{ fontSize, color }}`:
 * nada abaixo de 13px e a cor segue o tema.
 */
export const Text = /* @__PURE__ */ forwardRef<HTMLElement, TextProps>(function Text(
  {
    size = "sm",
    tone = "default",
    weight,
    numeric,
    truncate,
    lines,
    wrap,
    as: Tag = "span",
    className,
    style,
    children,
    ...rest
  },
  ref,
) {
  // Só `undefined` desliga o corte: `lines={0}` vira 1 linha, dentro do contrato 1..6.
  const clamp = lines === undefined || Number.isNaN(lines) ? undefined : Math.min(6, Math.max(1, Math.round(lines)));
  return (
    <Tag
      data-slot="text"
      ref={ref}
      className={cx("sn-text", className)}
      data-size={size}
      data-tone={tone === "default" ? undefined : tone}
      data-weight={weight}
      data-numeric={numeric || undefined}
      data-truncate={truncate || undefined}
      data-clamp={clamp ? "" : undefined}
      data-wrap={wrap}
      style={clamp ? ({ "--sn-text-lines": clamp, ...style } as CSSProperties) : style}
      {...rest}
    >
      {children}
    </Tag>
  );
});
