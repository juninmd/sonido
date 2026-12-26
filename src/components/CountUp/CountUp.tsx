import { type HTMLAttributes, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../utils/useReducedMotion";
import { useSonido } from "../SonidoProvider";

export interface CountUpProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  value: number;
  /** Duração em ms. */
  duration?: number;
  /** Formatação final (padrão: `Intl` no locale do provider). */
  format?: (n: number) => string;
  /** Locale de formatação. Padrão: o do `SonidoProvider`. */
  locale?: string;
  className?: string;
}

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t));
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Número que anima até o valor (rAF, easeOutExpo). Instantâneo com reduced-motion. */
export function CountUp({ value, duration = 900, format, locale: localeProp, className, ...rest }: CountUpProps) {
  const { locale: ctxLocale } = useSonido();
  const locale = localeProp ?? ctxLocale;
  const reduced = useReducedMotion();
  // Começa em 0 no servidor e no primeiro render do cliente (hidratação igual); com reduced-motion,
  // o efeito abaixo aplica o valor final antes de qualquer animação.
  const [shown, setShown] = useState(0);
  const from = useRef(shown);

  useIsoLayoutEffect(() => {
    if (reduced) {
      setShown(value);
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const v = a + (value - a) * easeOutExpo(t);
      from.current = v;
      setShown(v);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration, reduced]);

  const fmt = format ?? ((n: number) => Math.round(n).toLocaleString(locale));
  return (
    <span
      data-slot="count-up"
      {...rest}
      className={className}
      style={{ fontVariantNumeric: "tabular-nums", ...rest.style }}
    >
      {fmt(shown)}
    </span>
  );
}
