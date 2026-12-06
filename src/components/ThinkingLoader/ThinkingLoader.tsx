import { type HTMLAttributes, useEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./ThinkingLoader.css";

const RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export interface ThinkingLoaderProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Rótulos em sequência, um por vez. */
  phases?: string[];
  /** Tempo de cada fase em ms quando não há `phase` controlada. */
  interval?: number;
  /** Índice controlado da fase; presente, o relógio para. */
  phase?: number;
  /** Recomeça depois da última fase em vez de parar nela. */
  loop?: boolean;
  /** Vira um check com o rótulo de conclusão. Voltar a `false` recomeça. */
  done?: boolean;
  /** Rótulo de conclusão: texto ou função com os segundos decorridos formatados. */
  doneLabel?: string | ((seconds: string) => string);
  size?: "sm" | "md";
  /** `pill` com borda, ou `plain` só o spinner e o texto. */
  variant?: "pill" | "plain";
}

/** Pílula de espera do assistente: spinner de oito raios e rótulo que passa pelas fases até virar conclusão. */
export function ThinkingLoader({
  phases: phasesProp,
  interval = 2200,
  phase: phaseProp,
  loop = false,
  done = false,
  doneLabel,
  size = "md",
  variant = "pill",
  className,
  ...rest
}: ThinkingLoaderProps) {
  const { locale, messages } = useSonido();
  const phases = phasesProp ?? messages.thinkingPhases;
  const [idx, setIdx] = useState(0);
  const startedAt = useRef<number | null>(null);
  const doneAt = useRef<number | null>(null);
  const wasDone = useRef(done);

  useEffect(() => {
    if (done) {
      if (!wasDone.current) {
        doneAt.current = Date.now();
        wasDone.current = true;
      }
      return;
    }
    if (wasDone.current) {
      wasDone.current = false;
      doneAt.current = null;
      startedAt.current = Date.now();
      setIdx(0);
      return;
    }
    if (startedAt.current === null) startedAt.current = Date.now();
    if (phaseProp !== undefined) return;
    const id = window.setInterval(() => {
      setIdx((cur) => {
        if (cur >= phases.length - 1) return loop ? 0 : cur;
        return cur + 1;
      });
    }, interval);
    return () => window.clearInterval(id);
  }, [done, phaseProp, interval, loop, phases.length]);

  const currentIdx = Math.min(Math.max(0, phaseProp ?? idx), Math.max(0, phases.length - 1));
  const seconds =
    doneAt.current !== null && startedAt.current !== null
      ? new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(
          Math.max(0, doneAt.current - startedAt.current) / 1000,
        )
      : new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(0);
  const label = done
    ? typeof doneLabel === "function"
      ? doneLabel(seconds)
      : (doneLabel ?? messages.thoughtFor(seconds))
    : (phases[currentIdx] ?? phases[0] ?? messages.thinking);

  return (
    <span
      data-slot="thinking-loader"
      role="status"
      aria-live="polite"
      className={cx(
        "sn-thinkingloader",
        `sn-thinkingloader--${variant}`,
        `sn-thinkingloader--${size}`,
        done && "sn-thinkingloader--done",
        className,
      )}
      {...rest}
    >
      {done ? (
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden
          className="sn-thinkingloader__rays"
        >
          {RAY_ANGLES.map((deg) => (
            <line
              key={deg}
              x1="12"
              y1="2.5"
              x2="12"
              y2="6"
              transform={`rotate(${deg} 12 12)`}
              opacity={1 - (deg / 45) * 0.09}
            />
          ))}
        </svg>
      )}
      <span className="sn-thinkingloader__label" key={label}>
        {label}
      </span>
    </span>
  );
}
