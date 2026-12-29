import { type HTMLAttributes, useEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./Countdown.css";

export interface CountdownProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Momento em que a contagem zera. */
  to: Date | string | number;
  /** O que está para acontecer; entra no nome acessível. */
  label: string;
  /** Chamado uma vez ao zerar. */
  onComplete?: () => void;
}

const left = (to: number) => (Number.isFinite(to) ? Math.max(0, Math.ceil((to - Date.now()) / 1000)) : 0);

/** Contagem regressiva em dias, horas, minutos e segundos para lançamentos e prazos de oferta. */
export function Countdown({ to, label, onComplete, className, ...rest }: CountdownProps) {
  const { messages } = useSonido();
  // Número estável: um `new Date()` novo a cada render não reinicia o relógio.
  const end = new Date(to).getTime();
  const [seconds, setSeconds] = useState(() => left(end));
  const notify = useRef(onComplete);
  notify.current = onComplete;
  const notified = useRef<number>(undefined);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    const tick = () => {
      const next = left(end);
      setSeconds(next);
      if (next > 0) return;
      clearInterval(timer);
      if (!Number.isFinite(end) || notified.current === end) return;
      notified.current = end;
      notify.current?.();
    };
    if (left(end) > 0) timer = setInterval(tick, 1000);
    tick();
    return () => clearInterval(timer);
  }, [end]);

  const units = [
    [Math.floor(seconds / 86400), messages.timeUnits.days],
    [Math.floor(seconds / 3600) % 24, messages.timeUnits.hours],
    [Math.floor(seconds / 60) % 60, messages.timeUnits.minutes],
    [seconds % 60, messages.timeUnits.seconds],
  ] as const;

  return (
    <div
      data-slot="countdown"
      role="timer"
      // Sem anúncio a cada segundo; o leitor lê quando a pessoa chega aqui.
      aria-live="off"
      aria-label={`${label}: ${units.map(([n, unit]) => `${n} ${unit}`).join(", ")}`}
      className={cx("sn-countdown", className)}
      // O servidor e o navegador calculam em instantes diferentes.
      suppressHydrationWarning
      {...rest}
    >
      {units.map(([n, unit]) => (
        <span key={unit} className="sn-countdown__unit" aria-hidden="true">
          <span key={n} className="sn-countdown__value" suppressHydrationWarning>
            {String(n).padStart(2, "0")}
          </span>
          <span className="sn-countdown__name">{unit}</span>
        </span>
      ))}
    </div>
  );
}
