import type { CSSProperties, HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { type Tone, toneVar } from "../../utils/tone";
import "./BorderBeam.css";

export interface BorderBeamProps extends HTMLAttributes<HTMLDivElement> {
  /** Cor do feixe. */
  tone?: Tone;
  /** Segundos para uma volta completa. */
  seconds?: number;
  /** Espessura da borda em px. */
  thickness?: number;
  /** Desliga o feixe e deixa só a borda comum, ex.: quando o processo terminou. */
  active?: boolean;
}

/** Um feixe de luz percorre a borda: marca o item que está em andamento ou merece atenção. */
export function BorderBeam({
  tone = "violet",
  seconds = 5,
  thickness = 2,
  active = true,
  className,
  style,
  children,
  ...rest
}: BorderBeamProps) {
  return (
    <div
      data-slot="border-beam"
      className={cx("sn-beam", className)}
      style={
        {
          "--sn-beam-color": toneVar(tone),
          "--sn-beam-seconds": `${seconds}s`,
          "--sn-beam-width": `${thickness}px`,
          ...style,
        } as CSSProperties
      }
      {...rest}
    >
      {children}
      {active && (
        <span className="sn-beam__ring" aria-hidden="true">
          <span className="sn-beam__light" />
        </span>
      )}
    </div>
  );
}
