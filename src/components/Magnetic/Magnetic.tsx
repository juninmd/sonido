import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { useMotionPref } from "../../utils/useMotionPref";
import "./Magnetic.css";

export interface MagneticProps extends HTMLAttributes<HTMLSpanElement> {
  /** Deslocamento máximo em px na direção do ponteiro. */
  strength?: number;
}

/**
 * Puxa o conteúdo de leve na direção do mouse. Envolva um único botão de destaque.
 * Não age no toque nem com movimento reduzido.
 */
export function Magnetic({ strength = 8, className, children, onPointerMove, onPointerLeave, ...rest }: MagneticProps) {
  const { animate } = useMotionPref();
  return (
    <span
      data-slot="magnetic"
      className={cx("sn-magnetic", className)}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (!animate || e.pointerType === "touch") return;
        const el = e.currentTarget;
        const box = el.getBoundingClientRect();
        const pull = (pos: number, size: number) =>
          size ? Math.max(-1, Math.min(1, (pos / size) * 2 - 1)) * strength : 0;
        el.style.translate = `${pull(e.clientX - box.left, box.width)}px ${pull(e.clientY - box.top, box.height)}px`;
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.translate = "";
        onPointerLeave?.(e);
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
