import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { useMotionPref } from "../../utils/useMotionPref";
import "./TiltCard.css";

export interface TiltCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Inclinação máxima em graus. */
  max?: number;
  /** Reflexo que acompanha o ponteiro. */
  glare?: boolean;
}

/** Cartão que se inclina em 3D na direção do mouse. Fica parado no toque e com movimento reduzido. */
export function TiltCard({
  max = 8,
  glare = true,
  className,
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}: TiltCardProps) {
  const { animate } = useMotionPref();
  return (
    <div
      data-slot="tilt-card"
      className={cx("sn-tilt", glare && "sn-tilt--glare", className)}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (!animate || e.pointerType === "touch") return;
        const el = e.currentTarget;
        const box = el.getBoundingClientRect();
        const x = box.width ? (e.clientX - box.left) / box.width : 0.5;
        const y = box.height ? (e.clientY - box.top) / box.height : 0.5;
        el.style.setProperty("--sn-tilt-x", `${(0.5 - y) * 2 * max}deg`);
        el.style.setProperty("--sn-tilt-y", `${(x - 0.5) * 2 * max}deg`);
        el.style.setProperty("--sn-glare-x", `${x * 100}%`);
        el.style.setProperty("--sn-glare-y", `${y * 100}%`);
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--sn-tilt-x");
        e.currentTarget.style.removeProperty("--sn-tilt-y");
        onPointerLeave?.(e);
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
