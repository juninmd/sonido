import type { CSSProperties, HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./GridBackground.css";

export interface GridBackgroundProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** `lines` desenha a grade; `dots`, um ponto em cada cruzamento. */
  variant?: "lines" | "dots";
  /** Tamanho da célula em px. */
  cellSize?: number;
  /** Deriva lenta das linhas (para com movimento reduzido). */
  animated?: boolean;
  /** Desvanece as bordas. */
  fade?: boolean;
}

/** Fundo de grade fina para seções e heróis; use dentro de um pai posicionado. */
export function GridBackground({
  variant = "lines",
  cellSize = 44,
  animated = true,
  fade = true,
  className,
  style,
  ...rest
}: GridBackgroundProps) {
  return (
    <div
      data-slot="grid-background"
      aria-hidden
      className={cx(
        "sn-gridbg",
        variant === "dots" && "sn-gridbg--dots",
        animated && "sn-gridbg--animated",
        fade && "sn-gridbg--fade",
        className,
      )}
      style={{ "--sn-gridbg-size": `${cellSize}px`, ...style } as CSSProperties}
      {...rest}
    />
  );
}
