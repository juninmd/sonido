import { useEffect, useRef } from "react";

/** Chama `tick` a cada segundo enquanto `running`. */
export function useTicker(running: boolean, tick: () => void) {
  const fn = useRef(tick);
  fn.current = tick;
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => fn.current(), 1000);
    return () => clearInterval(id);
  }, [running]);
}
