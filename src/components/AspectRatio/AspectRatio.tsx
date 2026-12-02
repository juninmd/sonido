import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./AspectRatio.css";

export interface AspectRatioProps extends HTMLAttributes<HTMLDivElement> {
  /** Proporção largura / altura: `16 / 9` (padrão), `4 / 3`, `1` (quadrado). */
  ratio?: number;
}

/** Caixa com proporção fixa. Os filhos diretos ocupam a caixa inteira (ex.: `<img>`, `<video>`). */
export function AspectRatio({ ratio = 16 / 9, className, style, ...rest }: AspectRatioProps) {
  return (
    <div
      data-slot="aspect-ratio"
      className={cx("sn-aspect-ratio", className)}
      style={{ aspectRatio: String(ratio), ...style }}
      {...rest}
    />
  );
}
