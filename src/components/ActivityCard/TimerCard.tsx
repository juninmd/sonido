import { type ReactNode, useEffect, useRef, useState } from "react";
import { formatElapsed } from "../../utils/format";
import type { Tone } from "../../utils/tone";
import { useCanvasLoop } from "../../utils/useCanvasLoop";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import { ActivityCard } from "./ActivityCard";
import { ActivityIcons as I } from "./icons";
import { useTicker } from "./useTicker";

/* ---------- Timer ---------- */

export interface TimerCardProps {
  /** Com `duration` (segundos) conta para trás; sem ela, conta o tempo decorrido. */
  duration?: number;
  /** Segundos já decorridos ao montar (só no modo decorrido). */
  startAt?: number;
  label?: ReactNode;
  tone?: Tone;
  /** Começa rodando. */
  autoStart?: boolean;
  /** Onda de áudio ao vivo no lugar do rótulo (gravação de voz). `level` lê o nível 0–1 a cada quadro. */
  wave?: boolean | (() => number);
  onDone?: () => void;
  /** Mostra o botão de parar. */
  onStop?: () => void;
  className?: string;
}

function Wave({ level }: { level?: () => number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const bars = useRef<number[]>([]);
  useCanvasLoop(
    ref,
    () => ({
      setup: (w) => {
        bars.current = Array.from({ length: Math.floor(w / 4) }, (_, i) => 0.25 + 0.5 * Math.abs(Math.sin(i * 0.7)));
      },
      draw: ({ ctx, w, h, t, still }) => {
        const b = bars.current;
        if (!still && t % 3 === 0) {
          const v = level ? level() : 0.2 + Math.abs(Math.sin(t * 0.09) * Math.sin(t * 0.023)) * 0.8 * Math.random();
          b.shift();
          b.push(Math.max(0.08, Math.min(1, v)));
        }
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = getComputedStyle(ref.current as HTMLCanvasElement).color;
        b.forEach((v, i) => {
          const bh = Math.max(2, v * h);
          ctx.globalAlpha = 0.35 + 0.65 * (i / b.length);
          ctx.fillRect(i * 4, (h - bh) / 2, 2, bh);
        });
        ctx.globalAlpha = 1;
      },
    }),
    [level],
  );
  return (
    <span className="sn-activity__wave-wrap" aria-hidden="true">
      <canvas ref={ref} className="sn-activity__wave" />
    </span>
  );
}

/** Timer de cozinha, pomodoro, cronômetro ou gravação: tempo grande, pausar e parar. */
export function TimerCard({
  duration,
  startAt = 0,
  label = duration != null ? "Timer" : "Gravando",
  tone = duration != null ? "gold" : "danger",
  autoStart = true,
  wave,
  onDone,
  onStop,
  className,
}: TimerCardProps) {
  const { messages: msg } = useSonido();
  const countdown = duration != null;
  const [sec, setSec] = useState(countdown ? duration : startAt);
  const [running, setRunning] = useState(autoStart);
  const [stopped, setStopped] = useState(false);
  useEffect(() => {
    if (duration != null) setSec(duration);
  }, [duration]);
  const done = useRef(onDone);
  done.current = onDone;
  const finished = countdown && sec === 0;
  useTicker(running && !finished && !stopped, () => setSec((s) => (countdown ? Math.max(0, s - 1) : s + 1)));
  useEffect(() => {
    if (!finished) return;
    setRunning(false);
    done.current?.();
  }, [finished]);
  const stop = () => {
    setStopped(true);
    setRunning(false);
    onStop?.();
  };
  const time = formatElapsed(sec);
  const level = typeof wave === "function" ? wave : undefined;
  return (
    <ActivityCard
      data-slot="timer-card"
      tone={tone}
      className={className}
      title={
        wave && !stopped ? (
          <Wave level={level} />
        ) : (
          <span className="sn-activity__label">{stopped ? "Parado" : label}</span>
        )
      }
      trailing={
        <div className="sn-activity__actions">
          <span
            role="timer"
            aria-label={`${typeof label === "string" ? label : msg.timer}: ${time}`}
            className="sn-activity__value"
          >
            {time}
          </span>
          <Button
            size="icon"
            variant="secondary"
            aria-label={running ? msg.pause : msg.resume}
            onClick={() => setRunning((r) => !r)}
            disabled={finished || stopped}
          >
            {running ? I.pause() : I.play()}
          </Button>
          {onStop && (
            <Button size="icon" variant="ghost" aria-label={msg.stop} onClick={stop} disabled={stopped}>
              {I.stop()}
            </Button>
          )}
        </div>
      }
    />
  );
}
