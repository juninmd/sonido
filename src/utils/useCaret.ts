import { useCallback, useLayoutEffect, useReducer, useRef } from "react";

/**
 * Devolve o cursor ao lugar depois que o React reescreve o valor filtrado ou mascarado de um campo controlado
 * (sem isto ele pula para o fim). Chame no `onChange` com o elemento e a posição no texto novo.
 */
export function useCaret(): (el: HTMLInputElement, at: number) => void {
  const pending = useRef<{ el: HTMLInputElement; at: number } | null>(null);
  // Garante um render mesmo quando o valor filtrado não mudou: o React também restaura o texto nesse caso.
  const [, redraw] = useReducer((n: number) => n + 1, 0);
  useLayoutEffect(() => {
    const p = pending.current;
    pending.current = null;
    if (p && document.activeElement === p.el) p.el.setSelectionRange(p.at, p.at);
  });
  return useCallback((el, at) => {
    pending.current = { el, at };
    redraw();
  }, []);
}
