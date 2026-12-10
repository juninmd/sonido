import { type HTMLAttributes, useRef } from "react";
import { cx } from "../../utils/cx";
import { useCanvasLoop } from "../../utils/useCanvasLoop";
import "./AsciiField.css";

export interface AsciiFieldProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** `trail` acende caracteres por onde o ponteiro passa; `wave` desenha uma onda que corre. */
  variant?: "trail" | "wave";
  /** Do mais fraco ao mais forte. */
  chars?: string;
  /** Lado da célula em px. */
  cellSize?: number;
}

/** Fundo de caracteres em canvas, na cor do texto do tema. Use dentro de um pai posicionado. */
export function AsciiField({
  variant = "trail",
  chars = ".:-=+*#%@",
  cellSize = 16,
  className,
  ...rest
}: AsciiFieldProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  // O canvas fica atrás do conteúdo: quem ouve o ponteiro é o pai dele.
  const pointer = useRef<[number, number] | null>(null);

  useCanvasLoop(canvas, () => {
    let heat = new Float32Array(0);
    let cols = 0;
    return {
      setup: (w, h) => {
        cols = Math.ceil(w / cellSize);
        heat = new Float32Array(cols * Math.ceil(h / cellSize));
      },
      draw: ({ ctx, t, still }) => {
        const el = canvas.current;
        if (!el || !cols) return;
        ctx.fillStyle = getComputedStyle(el).color;
        ctx.font = `${cellSize - 3}px ui-monospace, monospace`;
        ctx.textBaseline = "top";
        const p = pointer.current;
        for (let i = 0; i < heat.length; i++) {
          const x = (i % cols) * cellSize;
          const y = Math.floor(i / cols) * cellSize;
          let v: number;
          if (variant === "wave" || still) {
            const time = still ? 0 : t;
            v = ((Math.sin(x / 70 + y / 110 + time / 40) * Math.cos(y / 55 - time / 70) + 1) / 2) ** 3;
          } else {
            const d = p ? Math.hypot(x - p[0], y - p[1]) : Number.POSITIVE_INFINITY;
            v = Math.max((heat[i] ?? 0) * 0.94, d < 60 ? 1 - d / 60 : 0);
            heat[i] = v;
          }
          if (v < 0.08) continue;
          ctx.globalAlpha = Math.min(1, v);
          ctx.fillText(chars[Math.min(chars.length - 1, Math.floor(v * chars.length))] ?? "", x, y);
        }
        ctx.globalAlpha = 1;
      },
    };
  }, [variant, chars, cellSize]);

  const attach = (root: HTMLDivElement | null) => {
    const host = root?.parentElement;
    if (!host) return;
    const move = (e: PointerEvent) => {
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
    <div ref={attach} data-slot="ascii-field" aria-hidden="true" className={cx("sn-ascii", className)} {...rest}>
      <canvas ref={canvas} className="sn-ascii__canvas" />
    </div>
  );
}
