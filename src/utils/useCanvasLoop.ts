import { type RefObject, useEffect } from "react";

export interface CanvasFrame {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  /** Frames since start (≈60 por segundo). */
  t: number;
  /** Tempo em ms (performance.now). */
  now: number;
  /** true no quadro parado de reduced-motion. */
  still: boolean;
}

export interface CanvasLoop {
  /** Chamado ao montar e a cada redimensionamento. */
  setup?: (w: number, h: number) => void;
  draw: (f: CanvasFrame) => void;
  /** Sob reduced-motion: desenha um quadro parado (padrão) ou nada. */
  stillFrame?: boolean;
}

/**
 * Loop de canvas compartilhado: DPR limitado a 2 (relido a cada resize: trocar de monitor
 * ou zoom muda a proporção), pausa fora da viewport (IntersectionObserver) e com a aba
 * oculta, e reduced-motion relido ao vivo (trocar a preferência do SO sem recarregar a
 * página para o loop e pinta o quadro parado).
 */
export function useCanvasLoop(ref: RefObject<HTMLCanvasElement | null>, make: () => CanvasLoop, deps: unknown[]) {
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext?.("2d");
    if (!cv || !ctx) return;
    const loop = make();
    const mq = typeof matchMedia !== "undefined" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
    let reduce = mq?.matches ?? false;
    let inView = true;
    let w = 0;
    let h = 0;
    let t = 0;
    let raf = 0;
    let running = false;
    const paintStill = () => {
      ctx.clearRect(0, 0, w, h);
      if (loop.stillFrame !== false) loop.draw({ ctx, w, h, t: 0, now: performance.now(), still: true });
    };
    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      loop.setup?.(w, h);
      if (reduce) paintStill();
    };
    const frame = (now: number) => {
      t++;
      ctx.clearRect(0, 0, w, h);
      loop.draw({ ctx, w, h, t, now, still: false });
      if (running) raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const start = () => {
      if (running || reduce || !inView || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const onMotionChange = () => {
      const next = mq?.matches ?? false;
      if (next === reduce) return;
      reduce = next;
      if (reduce) {
        stop();
        paintStill();
      } else {
        start();
      }
    };
    mq?.addEventListener?.("change", onMotionChange);
    const io =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.target !== cv) continue;
                inView = entry.isIntersecting;
                if (inView) start();
                else stop();
              }
            },
            { threshold: 0 },
          );
    io?.observe(cv);
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(size);
    ro?.observe(cv);
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    size();
    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      ro?.disconnect();
      io?.disconnect();
      mq?.removeEventListener?.("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
    // biome-ignore lint/correctness/useExhaustiveDependencies: as deps vêm de quem chama o hook
  }, deps);
}

export const rnd = (a: number, b: number) => a + Math.random() * (b - a);
