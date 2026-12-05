import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Artwork } from "../Artwork";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./MediaControls.css";

export interface MediaTime {
  /** Posição atual, em segundos. */
  current: number;
  /** Duração total, em segundos. */
  duration: number;
}

export interface MediaControlsProps
  extends Omit<HTMLAttributes<HTMLElement>, "title" | "onVolumeChange" | "className"> {
  /** `buffering` mostra o spinner no lugar do play. */
  status: "playing" | "paused" | "buffering";
  /** Nome da faixa; também é o nome acessível do bloco. */
  title: string;
  /** Linha de apoio (artista, série). */
  subtitle?: string;
  /** Capa. Sem `src`, o Artwork desenha o gradiente com as iniciais. */
  artwork?: { src?: string };
  time: MediaTime;
  /** Pedido de posição, em segundos (arraste da busca). */
  onSeek: (seconds: number) => void;
  onPlayPause: () => void;
  /** Sem esta função, o botão de próxima faixa não aparece. */
  onNext?: () => void;
  /** Sem esta função, o botão de faixa anterior não aparece. */
  onPrevious?: () => void;
  /** 0 a 1. Sem `onVolumeChange`, o volume não aparece. */
  volume?: number;
  onVolumeChange?: (volume: number) => void;
  /** Mudo ligado. Mostra o ícone de som cortado. */
  muted?: boolean;
  /** Sem esta função, o botão de mudo não aparece. */
  onMuteToggle?: () => void;
  /** Aleatório ligado. Sem `onShuffleToggle`, o botão não aparece. */
  shuffle?: boolean;
  onShuffleToggle?: () => void;
  /** Repetição: `off` desligada, `all` a fila toda, `one` a faixa atual. */
  repeat?: "off" | "all" | "one";
  /** Avança o modo de repetição (off, all, one). Sem ela, o botão não aparece. */
  onRepeatCycle?: () => void;
  /** Ações extras à direita (curtir, fila, letra). */
  actions?: ReactNode;
  /** Versão de uma linha, para o mini player. */
  compact?: boolean;
  /** Classe extra no bloco raiz. */
  className?: string;
}

/** `m:ss`, arredondando e nunca passando de zero. */
export function mediaClock(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function Icon({ children, filled = false }: { children: ReactNode; filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const PlayIcon = () => (
  <Icon filled>
    <path d="M8 5.5v13l11-6.5z" stroke="none" />
  </Icon>
);
const PauseIcon = () => (
  <Icon filled>
    <path d="M8 5h3v14H8zM13 5h3v14h-3z" stroke="none" />
  </Icon>
);
const PreviousIcon = () => (
  <Icon>
    <path d="M6 5v14M18 6l-9 6 9 6z" />
  </Icon>
);
const NextIcon = () => (
  <Icon>
    <path d="M18 5v14M6 6l9 6-9 6z" />
  </Icon>
);
const VolumeIcon = () => (
  <Icon>
    <path d="M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6" />
  </Icon>
);
const MuteIcon = () => (
  <Icon>
    <path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6" />
  </Icon>
);
const ShuffleIcon = () => (
  <Icon>
    <path d="M3 7h3l4 5M3 17h3l11-10h4M17 4l3 3-3 3M17 14l3 3-3 3M14 14l3 3" />
  </Icon>
);
const RepeatIcon = () => (
  <Icon>
    <path d="M4 9V7h13l-3-3M20 15v2H7l3 3" />
  </Icon>
);
const RepeatOneIcon = () => (
  <Icon>
    <path d="M4 9V7h13l-3-3M20 15v2H7l3 3M12 10v5M11 11l1-1" />
  </Icon>
);

/**
 * Controle de reprodução de áudio ou vídeo (PlayerBar do ytm-desktop). O estado vive no app:
 * o componente só desenha o transporte, o tempo e o volume e devolve as ações.
 */
export function MediaControls({
  status,
  title,
  subtitle,
  artwork,
  time,
  onSeek,
  onPlayPause,
  onNext,
  onPrevious,
  volume,
  onVolumeChange,
  muted = false,
  onMuteToggle,
  shuffle = false,
  onShuffleToggle,
  repeat = "off",
  onRepeatCycle,
  actions,
  compact = false,
  className,
  ...rest
}: MediaControlsProps) {
  const { messages } = useSonido();
  const duration = Math.max(0, time.duration);
  const current = Math.min(Math.max(0, time.current), duration || 0);
  const seekPct = duration > 0 ? (current / duration) * 100 : 0;
  const playing = status === "playing";

  return (
    <section
      data-slot="media-controls"
      {...rest}
      className={cx("sn-media", compact && "sn-media--compact", className)}
      aria-label={title}
      data-status={status}
    >
      <div className="sn-media__now">
        <Artwork title={title} src={artwork?.src} decorative className="sn-media__art" />
        <div className="sn-media__meta">
          <p className="sn-media__title">{title}</p>
          {subtitle && <p className="sn-media__subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="sn-media__main">
        <div className="sn-media__seek">
          <span className="sn-media__time">{mediaClock(current)}</span>
          <input
            type="range"
            className="sn-media__range"
            min={0}
            max={Math.max(1, Math.round(duration))}
            step={1}
            value={Math.round(current)}
            aria-label={messages.seek}
            aria-valuetext={`${mediaClock(current)} / ${mediaClock(duration)}`}
            style={{ "--sn-media-pct": `${seekPct}%` } as CSSProperties}
            onChange={(event) => onSeek(Number(event.target.value))}
          />
          <span className="sn-media__time">{mediaClock(duration)}</span>
        </div>

        <div className="sn-media__row">
          {onShuffleToggle && (
            <Button
              variant="ghost"
              size="icon"
              aria-label={messages.shuffle}
              aria-pressed={shuffle}
              className="sn-media__toggle"
              onClick={onShuffleToggle}
            >
              <ShuffleIcon />
            </Button>
          )}
          {onPrevious && (
            <Button variant="ghost" size="icon" aria-label={messages.previous} onClick={onPrevious}>
              <PreviousIcon />
            </Button>
          )}
          <Button
            variant="primary"
            size="icon"
            aria-label={playing ? messages.pause : messages.play}
            loading={status === "buffering"}
            onClick={onPlayPause}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </Button>
          {onNext && (
            <Button variant="ghost" size="icon" aria-label={messages.next} onClick={onNext}>
              <NextIcon />
            </Button>
          )}
          {onRepeatCycle && (
            <Button
              variant="ghost"
              size="icon"
              aria-label={
                repeat === "all" ? messages.repeatAll : repeat === "one" ? messages.repeatOne : messages.repeat
              }
              aria-pressed={repeat !== "off"}
              data-repeat={repeat}
              className="sn-media__toggle"
              onClick={onRepeatCycle}
            >
              {repeat === "one" ? <RepeatOneIcon /> : <RepeatIcon />}
            </Button>
          )}

          {actions && <div className="sn-media__actions">{actions}</div>}

          {(onVolumeChange || onMuteToggle) && (
            <div className="sn-media__volume">
              {onMuteToggle && (
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={muted ? messages.unmute : messages.mute}
                  aria-pressed={muted}
                  onClick={onMuteToggle}
                >
                  {muted ? <MuteIcon /> : <VolumeIcon />}
                </Button>
              )}
              {onVolumeChange && (
                <input
                  type="range"
                  className="sn-media__range sn-media__range--volume"
                  min={0}
                  max={100}
                  step={1}
                  value={Math.round((muted ? 0 : Math.max(0, Math.min(1, volume ?? 0))) * 100)}
                  aria-label={messages.volume}
                  style={{ "--sn-media-pct": `${muted ? 0 : Math.round((volume ?? 0) * 100)}%` } as CSSProperties}
                  onChange={(event) => {
                    const next = Number(event.target.value) / 100;
                    // Mexer no volume com mudo ligado tira o mudo; arrastar até zero continua mudo.
                    if (muted && next > 0) onMuteToggle?.();
                    onVolumeChange(next);
                  }}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
