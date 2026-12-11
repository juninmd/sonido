import type { CSSProperties, HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./SplitFlap.css";

export interface SplitFlapProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  value: string;
  /** Largura fixa em casas; completa com espaços. */
  length?: number;
}

/** Placar de palhetas, como o de aeroporto: cada letra vira quando muda. */
export function SplitFlap({ value, length, className, ...rest }: SplitFlapProps) {
  const text = value.toUpperCase();
  const cells = Array.from(length ? text.padEnd(length).slice(0, length) : text);
  return (
    <span data-slot="split-flap" className={cx("sn-flap", className)} {...rest}>
      <span className="sn-visually-hidden">{value}</span>
      <span className="sn-flap__board" aria-hidden="true">
        {cells.map((char, i) => (
          // A chave leva a letra: trocar a letra remonta a palheta e repete a virada.
          // biome-ignore lint/suspicious/noArrayIndexKey: casas fixas
          <span key={`${i}-${char}`} className="sn-flap__cell" style={{ "--sn-flap-i": i } as CSSProperties}>
            {char === " " ? "\u00a0" : char}
          </span>
        ))}
      </span>
    </span>
  );
}
