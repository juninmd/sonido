import { type RefObject, useLayoutEffect, useState } from "react";

export type Placement = "bottom-start" | "bottom-end" | "top-start" | "top-end";

/**
 * Posição fixa de uma camada em relação ao gatilho. Vira para cima/baixo
 * quando falta espaço e não sai da tela. Recalcula em scroll e resize, no máximo
 * uma vez por quadro, e só renderiza de novo quando a posição muda.
 */
export function usePopoverPosition(
  open: boolean,
  anchor: RefObject<HTMLElement | null>,
  layer: RefObject<HTMLElement | null>,
  placement: Placement = "bottom-start",
  offset = 8,
) {
  const [pos, setPos] = useState<{ top: number; left: number; side: "top" | "bottom" }>({
    top: 0,
    left: 0,
    side: "bottom",
  });
  useLayoutEffect(() => {
    if (!open) return;
    const update = () => {
      const a = anchor.current?.getBoundingClientRect();
      const l = layer.current?.getBoundingClientRect();
      if (!a || !l) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      let side: "top" | "bottom" = placement.startsWith("top") ? "top" : "bottom";
      if (side === "bottom" && a.bottom + offset + l.height > vh && a.top - offset - l.height > 0) side = "top";
      if (side === "top" && a.top - offset - l.height < 0) side = "bottom";
      const top = side === "bottom" ? a.bottom + offset : a.top - offset - l.height;
      const rtl = getComputedStyle(anchor.current as Element).direction === "rtl";
      const end = placement.endsWith("end") !== rtl;
      let left = end ? a.right - l.width : a.left;
      left = Math.max(8, Math.min(left, vw - l.width - 8));
      setPos((prev) => (prev.top === top && prev.left === left && prev.side === side ? prev : { top, left, side }));
    };
    update();
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    const opts = { capture: true, passive: true } as const;
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("scroll", schedule, opts);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, opts);
    };
  }, [open, anchor, layer, placement, offset]);
  return pos;
}
