import { type RefObject, useEffect } from "react";
import { useMotionPref } from "./useMotionPref";

/** As cenas contam quadros de 60 Hz: em monitor de 120, 144 ou 240 Hz elas correriam e custariam mais. */
const FRAME = 1000 / 60;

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
 * ou zoom muda a proporção), no máximo 60 quadros por segundo, pausa fora da viewport (IntersectionObserver) e com a aba
 * oculta, e reduced-motion relido ao vivo (trocar a preferência do SO sem recarregar a
 * página para o loop e pinta o quadro parado).
 */
export function useCanvasLoop(ref: RefObject<HTMLCanvasElement | null>, make: () => CanvasLoop, deps: unknown[]) {
  // Segue a preferência do SO e a escolhida em `setMotionPref`.
  const { animate } = useMotionPref();
  // biome-ignore lint/correctness/useExhaustiveDependencies: as deps vêm de quem chama o hook
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext?.("2d");
    if (!cv || !ctx) return;
    const loop = make();
    const reduce = !animate;
    let inView = true;
    let w = 0;
    let h = 0;
    let t = 0;
    let raf = 0;
    let due = 0;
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
      if (running) raf = requestAnimationFrame(frame);
      // Folga de 4 ms: o relógio do rAF treme e, em 60 Hz, nenhum quadro pode ser pulado.
      if (now < due - 4) return;
      due = Math.max(due + FRAME, now);
      t++;
      ctx.clearRect(0, 0, w, h);
      loop.draw({ ctx, w, h, t, now, still: false });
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
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [...deps, animate]);
}

export const rnd = (a: number, b: number) => a + Math.random() * (b - a);
