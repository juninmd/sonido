import type { CSSProperties, HTMLAttributes, Ref } from "react";
import { cx } from "../../utils/cx";
import { Slot } from "../../utils/Slot";
import { type Tone, toneVar } from "../../utils/tone";
import "./Surface.css";

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  /** `raised` flutua sobre o fundo; `flat` é vidro sem sombra; `recessed` afunda (campos, poços de dados). */
  depth?: "raised" | "flat" | "recessed";
  /** Tinta funcional no vidro. */
  tone?: Tone;
  padding?: "none" | "sm" | "md" | "lg";
  radius?: "control" | "md" | "lg" | "pill";
  /** Passa classes e props para o único filho (ex.: um `<a>` ou `<section>`). */
  asChild?: boolean;
  /** Um reflexo na borda acompanha o ponteiro. Decorativo; some no toque e com movimento reduzido. */
  specular?: boolean;
}

/** Material de vidro do Sonido como bloco simples, para montar componentes próprios. */
export function Surface({
  depth = "raised",
  tone,
  padding = "md",
  radius = "md",
  asChild,
  specular,
  onPointerMove,
  className,
  style,
  ref,
  ...rest
}: SurfaceProps & { ref?: Ref<HTMLDivElement> }) {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      data-slot="surface"
      ref={ref}
      className={cx(
        "sn-surface",
        `sn-surface--${depth}`,
        `sn-surface--pad-${padding}`,
        `sn-surface--r-${radius}`,
        tone && "sn-surface--tinted",
        specular && "sn-surface--specular",
        className,
      )}
      style={tone ? ({ "--sn-surface-tone": toneVar(tone), ...style } as CSSProperties) : style}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (!specular) return;
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--sn-mx", `${e.clientX - box.left}px`);
        e.currentTarget.style.setProperty("--sn-my", `${e.clientY - box.top}px`);
      }}
      {...rest}
    />
  );
}
