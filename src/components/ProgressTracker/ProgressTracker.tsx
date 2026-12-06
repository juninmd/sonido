import { type HTMLAttributes, useEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./ProgressTracker.css";

export interface ProgressStep {
  id: string;
  label: string;
  done?: boolean;
  /** Ícone opcional à esquerda do rótulo. */
  icon?: React.ReactNode;
}

export interface ProgressTrackerProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "onChange"> {
  /** Passos curtos de uma lista (até uns oito leem bem). */
  steps: ProgressStep[];
  /** Título acima da barra. Padrão: texto interno "Primeiros passos". */
  title?: string;
  /** Marca um passo de cada vez e recomeça no fim; qualquer interação para. */
  autoPlay?: boolean;
  /** Pausa entre dois passos automáticos, em ms. */
  interval?: number;
  /** Chamado com os passos e seus estados a cada mudança feita pela pessoa. */
  onChange?: (steps: ProgressStep[]) => void;
}

/** Checklist de primeiros passos: barra de progresso e passos que se marcam, com auto-play para demonstração. */
export function ProgressTracker({
  steps: stepsProp,
  title,
  autoPlay = false,
  interval = 2200,
  onChange,
  className,
  ...rest
}: ProgressTrackerProps) {
  const { messages } = useSonido();
  const [steps, setSteps] = useState<ProgressStep[]>(stepsProp);
  const [playing, setPlaying] = useState(autoPlay);
  const timer = useRef<number | undefined>(undefined);
  const doneCount = steps.filter((s) => s.done).length;
  const pct = steps.length ? Math.round((doneCount / steps.length) * 100) : 0;

  useEffect(() => {
    if (!playing) return;
    timer.current = window.setInterval(() => {
      setSteps((cur) => {
        const nextIdx = cur.findIndex((s) => !s.done);
        if (nextIdx === -1) return cur.map((s) => ({ ...s, done: false }));
        return cur.map((s, i) => (i === nextIdx ? { ...s, done: true } : s));
      });
    }, interval);
    return () => window.clearInterval(timer.current);
  }, [playing, interval]);

  const stop = () => {
    if (playing) setPlaying(false);
  };

  const toggle = (index: number) => {
    stop();
    setSteps((cur) => {
      const next = cur.map((s, i) => (i === index ? { ...s, done: !s.done } : s));
      onChange?.(next);
      return next;
    });
  };

  return (
    <section
      data-slot="progress-tracker"
      aria-label={title ?? messages.trackerTitle}
      className={cx("sn-progresstracker", className)}
      onPointerDown={stop}
      onKeyDownCapture={stop}
      {...rest}
    >
      <header className="sn-progresstracker__head">
        <h3 className="sn-progresstracker__title">{title ?? messages.trackerTitle}</h3>
        <span className="sn-progresstracker__count">{messages.progressOf(doneCount, steps.length)}</span>
      </header>
      <div
        className="sn-progresstracker__bar"
        role="progressbar"
        aria-valuenow={doneCount}
        aria-valuemin={0}
        aria-valuemax={steps.length}
        aria-valuetext={messages.progressOf(doneCount, steps.length)}
        aria-label={title ?? messages.trackerTitle}
      >
        <span className="sn-progresstracker__fill" style={{ transform: `scaleX(${pct / 100})` }} />
      </div>
      <ul className="sn-progresstracker__list">
        {steps.map((step, i) => (
          <li key={step.id}>
            <button
              type="button"
              role="checkbox"
              aria-checked={Boolean(step.done)}
              className={cx("sn-progresstracker__step", step.done && "sn-progresstracker__step--done")}
              onClick={() => toggle(i)}
            >
              <span className="sn-progresstracker__box" aria-hidden>
                {step.done ? (
                  <svg
                    viewBox="0 0 24 24"
                    width="13"
                    height="13"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                    className="sn-progresstracker__tick"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                ) : step.icon ? (
                  <span className="sn-progresstracker__stepicon">{step.icon}</span>
                ) : null}
              </span>
              <span className="sn-progresstracker__label">{step.label}</span>
              {step.done && <span className="sn-visually-hidden">{messages.stepDone}</span>}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
