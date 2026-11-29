import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./Text.css";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** Tamanho da escala do corpo: `xs` 13px (legenda, mínimo legível), `sm` 15px (padrão), `lg` 18px. */
  size?: "xs" | "sm" | "lg";
  /** `default` texto principal, `dim` secundário, `faint` dica, ou um tom semântico. */
  tone?: "default" | "dim" | "faint" | "accent" | "success" | "warning" | "danger";
  /** Peso: `regular` 400, `medium` 500, `strong` 600. Hierarquia vem do peso e da cor, não de tamanhos novos. */
  weight?: "regular" | "medium" | "strong";
  /** Números com largura fixa (preços, tempos, contagens) sem trocar de fonte. */
  numeric?: boolean;
  /** Corta em uma linha com reticências. */
  truncate?: boolean;
  /** Elemento: `span` (padrão), `p`, `div`, `label`, `small`... */
  as?: ElementType;
  children?: ReactNode;
}

/**
 * Texto do corpo na escala de 3 tamanhos do Sonido. Use no lugar de `style={{ fontSize, color }}`:
 * nada abaixo de 13px e a cor segue o tema.
 */
export function Text({
  size = "sm",
  tone = "default",
  weight,
  numeric,
  truncate,
  as: Tag = "span",
  className,
  children,
  ...rest
}: TextProps) {
  return (
    <Tag
      className={cx("sn-text", className)}
      data-size={size}
      data-tone={tone === "default" ? undefined : tone}
      data-weight={weight}
      data-numeric={numeric || undefined}
      data-truncate={truncate || undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
