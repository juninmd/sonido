import type { CSSProperties, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./Captions.css";

export interface CaptionCue {
  start: number;
  end: number;
  text: ReactNode;
}

export interface CaptionsProps {
  cues: CaptionCue[];
  /** Índice da faixa ativa. */
  activeIndex?: number;
  /** Deslocamento aplicado à legenda, em ms. */
  offsetMs?: number;
  /** Com `onOffsetChange`, mostra os botões de ajuste fino. */
  onOffsetChange?: (offsetMs: number) => void;
  size?: "sm" | "md" | "lg";
  /** Opacidade do fundo, de 0 a 100. */
  background?: number;
  color?: "white" | "yellow";
  label?: string;
  className?: string;
}

const STEP = 100;

/**
 * Faixa de legenda sobre o vídeo (player-captions-view do nerd-watch). Mostra uma fala por vez e,
 * com `onOffsetChange`, deixa adiantar ou atrasar em passos de 100 ms.
 */
export function Captions({
  cues,
  activeIndex = 0,
  offsetMs = 0,
  onOffsetChange,
  size = "md",
  background = 60,
  color = "white",
  label,
  className,
}: CaptionsProps) {
  const { messages } = useSonido();
  const cue = cues[activeIndex];
  const bg = Math.min(100, Math.max(0, background));

  return (
    <figure
      className={cx("sn-captions", className)}
      aria-label={label ?? messages.captions}
      data-size={size}
      data-color={color}
      style={{ "--sn-caption-bg": `${bg}%` } as CSSProperties}
    >
      <figcaption className="sn-captions__cue" aria-live="off">
        {cue?.text ?? ""}
      </figcaption>
      {onOffsetChange && (
        <div className="sn-captions__offset" role="group" aria-label={messages.captions}>
          <Button variant="secondary" appearance="outline" size="xs" onClick={() => onOffsetChange(offsetMs - STEP)}>
            {messages.earlier}
          </Button>
          <output className="sn-captions__value">{offsetMs} ms</output>
          <Button variant="secondary" appearance="outline" size="xs" onClick={() => onOffsetChange(offsetMs + STEP)}>
            {messages.later}
          </Button>
          <Button variant="ghost" size="xs" onClick={() => onOffsetChange(0)}>
            {messages.reset}
          </Button>
        </div>
      )}
    </figure>
  );
}
