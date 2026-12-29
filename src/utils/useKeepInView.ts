import { type RefObject, useEffect, useLayoutEffect } from "react";
import { onViewportChange } from "./viewport-listener";

const GAP = 8;
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Quanto deslocar a faixa `start..start+size` para caber em `min..max`. Sem espaço, vale o começo. */
export function shiftInto(start: number, size: number, min: number, max: number): number {
  return Math.max(min, Math.min(start, max - size)) - start;
}

/**
 * Mantém dentro da tela uma camada `position: absolute` presa ao gatilho, empurrando-a para o lado com `translate`.
 * Ancestral que corta na horizontal (palco de vídeo, cartão) conta como borda.
 */
export function useKeepInView(ref: RefObject<HTMLElement | null>, open: boolean) {
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!open || !el) return;
    const place = () => {
      const parent = el.offsetParent;
      if (!parent) return;
      let min = GAP;
      let max = document.documentElement.clientWidth - GAP;
      for (let p: Element | null = parent; p && p !== document.body; p = p.parentElement) {
        if (getComputedStyle(p).overflowX === "visible") continue;
        const box = p.getBoundingClientRect();
        min = Math.max(min, box.left);
        max = Math.min(max, box.right);
      }
      // offsetLeft/offsetWidth ignoram o transform da animação de entrada e o próprio `translate`.
      const start = parent.getBoundingClientRect().left + parent.clientLeft + el.offsetLeft;
      const shift = shiftInto(start, el.offsetWidth, min, max);
      el.style.translate = shift ? `${shift}px` : "";
    };
    place();
    return onViewportChange(place);
  }, [ref, open]);
}
