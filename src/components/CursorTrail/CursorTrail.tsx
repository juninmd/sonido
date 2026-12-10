import { type HTMLAttributes, useRef } from "react";
import { cx } from "../../utils/cx";
import { type Tone, toneVar } from "../../utils/tone";
import { useCanvasLoop } from "../../utils/useCanvasLoop";
import "./CursorTrail.css";

export interface CursorTrailProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** `comet` é um rastro contínuo, `sparks` solta faíscas, `ring` é um anel que persegue o ponteiro. */
  variant?: "comet" | "sparks" | "ring";
  tone?: Tone;
}

type Dot = { x: number; y: number; vx: number; vy: number; life: number };

/**
 * Efeito decorativo que acompanha o mouse dentro do pai posicionado. Não esconde o cursor do sistema,
 * não aparece no toque nem com movimento reduzido.
 */
export function CursorTrail({ variant = "comet", tone = "accent", className, style, ...rest }: CursorTrailProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pointer = useRef<[number, number] | null>(null);

  useCanvasLoop(canvas, () => {
    let dots: Dot[] = [];
    let ring: [number, number] | null = null;
    return {
      stillFrame: false,
      draw: ({ ctx }) => {
        const el = canvas.current;
        if (!el) return;
        const color = getComputedStyle(el).color;
        ctx.fillStyle = color;
        ctx.strokeStyle = color;
        const p = pointer.current;
        if (variant === "ring") {
          if (!p) {
            ring = null;
            return;
          }
          ring = ring ? [ring[0] + (p[0] - ring[0]) * 0.18, ring[1] + (p[1] - ring[1]) * 0.18] : p;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(ring[0], ring[1], 16, 0, Math.PI * 2);
          ctx.stroke();
          return;
        }
        if (p) {
          const spread = variant === "sparks" ? 2.5 : 0;
          dots.push({
            x: p[0],
            y: p[1],
            vx: (Math.random() - 0.5) * spread,
            vy: (Math.random() - 0.5) * spread,
            life: 1,
          });
          if (dots.length > 60) dots = dots.slice(-60);
        }
        for (const d of dots) {
          d.x += d.vx;
          d.y += d.vy;
          d.life -= 0.035;
          ctx.globalAlpha = Math.max(0, d.life) * 0.8;
          ctx.beginPath();
          ctx.arc(d.x, d.y, Math.max(0, d.life) * (variant === "sparks" ? 2.5 : 7), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        dots = dots.filter((d) => d.life > 0);
      },
    };
  }, [variant, tone]);

  // O canvas não recebe eventos: quem ouve é o pai.
  const attach = (root: HTMLDivElement | null) => {
    const host = root?.parentElement;
    if (!host) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const box = root.getBoundingClientRect();
      pointer.current = [e.clientX - box.left, e.clientY - box.top];
    };
    const leave = () => {
      pointer.current = null;
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  };

  return (
    <div
      ref={attach}
      data-slot="cursor-trail"
      aria-hidden="true"
      className={cx("sn-trail", className)}
      style={{ color: toneVar(tone), ...style }}
      {...rest}
    >
      <canvas ref={canvas} className="sn-trail__canvas" />
    </div>
  );
}
