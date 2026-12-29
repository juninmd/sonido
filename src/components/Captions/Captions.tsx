import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./Captions.css";

export interface CaptionCue {
  start: number;
  end: number;
  text: ReactNode;
}

export interface CaptionsProps extends Omit<HTMLAttributes<HTMLElement>, "color" | "className"> {
  /** Falas em ordem de tempo. Só a de `activeIndex` aparece. */
  cues: CaptionCue[];
  /** Índice da fala a mostrar. Padrão: 0. */
  activeIndex?: number;
  /** Deslocamento aplicado à legenda, em ms. Só informativo sem `onOffsetChange`. */
  offsetMs?: number;
  /** Com `onOffsetChange`, mostra os botões de ajuste fino (passos de 100 ms e zerar). */
  onOffsetChange?: (offsetMs: number) => void;
  /** Tamanho do texto. Padrão: "md". */
  size?: "sm" | "md" | "lg";
  /** Opacidade do fundo da fala, de 0 a 100. Padrão: 60. */
  background?: number;
  /** Cor do texto. Padrão: "white" (texto do tema). */
  color?: "white" | "yellow";
  /** Estilo extra aplicado à fala (ex.: fonte ou cor própria do app). Sobrescreve os ajustes acima. */
  captionsStyle?: CSSProperties;
  /** Nome do bloco de legendas. Padrão: mensagem `captions`. */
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
  captionsStyle,
  label,
  className,
  ...rest
}: CaptionsProps) {
  const { messages } = useSonido();
  const cue = cues[activeIndex];
  const bg = Math.min(100, Math.max(0, background));

  return (
    <figure
      data-slot="captions"
      {...rest}
      className={cx("sn-captions", className)}
      aria-label={label ?? messages.captions}
      data-size={size}
      data-color={color}
      style={{ ...rest.style, "--sn-caption-bg": `${bg}%` } as CSSProperties}
    >
      <figcaption key={activeIndex} className="sn-captions__cue" style={captionsStyle} aria-live="off">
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
