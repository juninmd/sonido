import { useCallback, useEffect, useRef, useState } from "react";

export type CopyState = "idle" | "copied" | "failed";

/**
 * Copia texto para a área de transferência e expõe o resultado real: `copied` só
 * aparece quando a escrita terminou, `failed` quando a API não existe ou falhou.
 * O estado volta para `idle` sozinho e o timer é cancelado ao desmontar.
 */
export function useCopy(resetMs = 1600) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | undefined>(undefined);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      window.clearTimeout(timer.current);
    };
  }, []);

  const copy = useCallback(
    async (text: string, onCopied?: () => void) => {
      let ok = false;
      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(text);
          ok = true;
        }
      } catch {
        ok = false;
      }
      if (!alive.current) return ok;
      setState(ok ? "copied" : "failed");
      if (ok) onCopied?.();
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        if (alive.current) setState("idle");
      }, resetMs);
      return ok;
    },
    [resetMs],
  );

  return { state, copy };
}
