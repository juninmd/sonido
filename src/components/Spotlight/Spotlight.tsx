import type { CSSProperties, HTMLAttributes, Ref } from "react";
import { cx } from "../../utils/cx";
import { type Tone, toneVar } from "../../utils/tone";
import "./Spotlight.css";

export interface SpotlightProps extends HTMLAttributes<HTMLDivElement> {
  /** Cor do foco de luz. */
  tone?: Tone;
  /** Raio do foco em px. */
  radius?: number;
}

/** Superfície em que um foco de luz acompanha o ponteiro, acendendo o fundo e a borda por perto. */
export function Spotlight({
  tone = "accent",
  radius = 220,
  className,
  style,
  children,
  onPointerMove,
  ref,
  ...rest
}: SpotlightProps & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      data-slot="spotlight"
      className={cx("sn-spotlight", className)}
      style={{ "--sn-spot-color": toneVar(tone), "--sn-spot-radius": `${radius}px`, ...style } as CSSProperties}
      onPointerMove={(e) => {
        // Escreve direto no estilo: um estado React renderizaria a cada movimento do mouse.
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--sn-spot-x", `${e.clientX - box.left}px`);
        e.currentTarget.style.setProperty("--sn-spot-y", `${e.clientY - box.top}px`);
        onPointerMove?.(e);
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
