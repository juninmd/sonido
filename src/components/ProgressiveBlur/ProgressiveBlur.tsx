import type { CSSProperties, HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./ProgressiveBlur.css";

export interface ProgressiveBlurProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Borda do pai posicionado onde o desfoque é mais forte. */
  side?: "top" | "bottom";
  /** Altura da faixa em px. */
  size?: number;
}

/** Desfoque que cresce em direção à borda: some o conteúdo sob uma barra sem um corte duro. */
export function ProgressiveBlur({ side = "bottom", size = 96, className, style, ...rest }: ProgressiveBlurProps) {
  return (
    <div
      data-slot="progressive-blur"
      aria-hidden="true"
      className={cx("sn-pblur", `sn-pblur--${side}`, className)}
      style={{ height: size, ...style }}
      {...rest}
    >
      {[1, 2, 4, 8].map((blur, i) => (
        <span key={blur} style={{ "--sn-pblur": `${blur}px`, "--sn-from": `${i * 20}%` } as CSSProperties} />
      ))}
    </div>
  );
}
