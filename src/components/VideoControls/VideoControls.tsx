import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { type MediaTime, mediaClock } from "../MediaControls/MediaControls";
import { useSonido } from "../SonidoProvider";
import { FullscreenIcon, MinimizeIcon, PauseIcon, PipIcon, PlayIcon, SeekIcon } from "./icons";
import { useVideoShortcuts } from "./useVideoShortcuts";
import { CaptionMenu, RateMenu } from "./VideoMenus";
import { clamp, VideoSeekBar } from "./VideoSeekBar";
import { VideoVolume } from "./VideoVolume";
import "./VideoControls.css";

export type VideoMarkKind = "intro" | "recap" | "credits";

/** Trecho marcado na busca (abertura, recapitulação, créditos), em segundos. */
export interface VideoMark {
  start: number;
  end: number;
  kind: VideoMarkKind;
}

export interface VideoCaptionTrack {
  key: string;
  label: string;
}

/** Textos que ainda não estão em `SonidoMessages`. Passe um parcial para traduzir. */
export interface VideoControlsLabels {
  region: string;
  fullscreen: string;
  exitFullscreen: string;
  pictureInPicture: string;
  captionsOff: string;
  skipBack: (seconds: number) => string;
  skipForward: (seconds: number) => string;
}

export interface VideoControlsProps
  extends Omit<HTMLAttributes<HTMLElement>, "onVolumeChange" | "onRateChange" | "className"> {
  /** `buffering` mostra o spinner no lugar do play. */
  status: "playing" | "paused" | "buffering";
  time: MediaTime;
  /** Ponto até onde o vídeo já foi baixado, em segundos. Sem ele, a faixa de carregado não aparece. */
  buffered?: number;
  /** Trechos destacados na busca (pular abertura, créditos). Visuais: o botão de pular fica no app. */
  marks?: VideoMark[];
  /** Pedido de posição, em segundos. O componente não toca no `<video>`. */
  onSeek: (seconds: number) => void;
  onPlayPause: () => void;
  /** Segundos de cada salto dos botões de voltar e avançar. `0` esconde os botões. Padrão: 10. */
  skipSeconds?: number;
  /** 0 a 1. Sem `onVolumeChange`, o controle de volume não aparece. */
  volume?: number;
  onVolumeChange?: (volume: number) => void;
  muted?: boolean;
  onMuteToggle?: () => void;
  /** Velocidade atual (ex.: 1.25). */
  rate?: number;
  /** Velocidades do menu. Padrão: 0.5 a 2. */
  rates?: number[];
  /** Sem esta função, o menu de velocidade não aparece. */
  onRateChange?: (rate: number) => void;
  /** Faixas de legenda. Sem nenhuma, o menu CC não aparece. */
  captionTracks?: VideoCaptionTrack[];
  /** Chave da legenda ativa. `null` ou ausente: legendas desligadas. */
  captionKey?: string | null;
  onCaptionsChange?: (key: string | null) => void;
  /** Tela cheia atual, para escolher o rótulo e o ícone. */
  fullscreen?: boolean;
  /** Sem esta função, o botão de tela cheia não aparece. Quem chama decide o elemento da tela cheia. */
  onFullscreenToggle?: () => void;
  pictureInPicture?: boolean;
  /** Sem esta função, o botão de picture-in-picture não aparece. */
  onPictureInPictureToggle?: () => void;
  /** Esconde a barra (o app marca quando o mouse fica parado). Foco de teclado sempre a traz de volta. */
  idle?: boolean;
  /**
   * Atalhos, enquanto nenhum campo, botão ou menu tem foco: Espaço ou K reproduz/pausa; ← e → andam 5 s;
   * ↑ e ↓ mudam o volume em 10%; M muda o mudo; F tela cheia; P picture-in-picture.
   */
  shortcuts?: boolean;
  labels?: Partial<VideoControlsLabels>;
  /** Slot à esquerda da fileira (ex.: título, próximo vídeo). */
  start?: ReactNode;
  /** Slot antes do PiP e da tela cheia (ex.: transmitir, qualidade). */
  actions?: ReactNode;
  /** Slot no fim da fileira. */
  end?: ReactNode;
  className?: string;
}

const RATES = [0.5, 0.75, 1, 1.25, 1.5, 2];
const SEEK_STEP_S = 5;
const VOLUME_STEP = 0.1;

const DEFAULT_LABELS: VideoControlsLabels = {
  region: "Controles do vídeo",
  fullscreen: "Tela cheia",
  exitFullscreen: "Sair da tela cheia",
  pictureInPicture: "Picture-in-picture",
  captionsOff: "Desligadas",
  skipBack: (s) => `Voltar ${s} segundos`,
  skipForward: (s) => `Avançar ${s} segundos`,
};

/**
 * Barra de controles sobre o palco de vídeo. Coloque dentro de um pai com `position: relative`:
 * ela preenche o pai e desenha só a barra. Tudo vem de props e callbacks; o `<video>` fica com o app.
 */
export function VideoControls({
  status,
  time,
  buffered,
  marks = [],
  onSeek,
  onPlayPause,
  skipSeconds = 10,
  volume,
  onVolumeChange,
  muted = false,
  onMuteToggle,
  rate = 1,
  rates = RATES,
  onRateChange,
  captionTracks,
  captionKey = null,
  onCaptionsChange,
  fullscreen = false,
  onFullscreenToggle,
  pictureInPicture = false,
  onPictureInPictureToggle,
  idle = false,
  shortcuts = true,
  labels,
  start,
  actions,
  end,
  className,
  ...rest
}: VideoControlsProps) {
  const { messages } = useSonido();
  const L = { ...DEFAULT_LABELS, ...labels };
  const duration = Math.max(0, time.duration);
  const current = clamp(time.current, 0, duration || Number.POSITIVE_INFINITY);
  const level = muted ? 0 : clamp(volume ?? 0, 0, 1);
  const playing = status === "playing";
  const skipBack = () => onSeek(Math.max(0, current - skipSeconds));
  const skipForward = () => onSeek(duration > 0 ? Math.min(duration, current + skipSeconds) : current + skipSeconds);

  useVideoShortcuts(shortcuts, (key) => {
    switch (key) {
      case " ":
      case "k":
        onPlayPause();
        return true;
      case "ArrowLeft":
        onSeek(Math.max(0, current - SEEK_STEP_S));
        return true;
      case "ArrowRight":
        onSeek(duration > 0 ? Math.min(duration, current + SEEK_STEP_S) : current + SEEK_STEP_S);
        return true;
      case "ArrowUp":
      case "ArrowDown": {
        if (!onVolumeChange) return false;
        const delta = key === "ArrowUp" ? VOLUME_STEP : -VOLUME_STEP;
        const next = clamp(level + delta, 0, 1);
        if (muted && next > 0) onMuteToggle?.();
        onVolumeChange(next);
        return true;
      }
      case "m":
        if (!onMuteToggle) return false;
        onMuteToggle();
        return true;
      case "f":
        if (!onFullscreenToggle) return false;
        onFullscreenToggle();
        return true;
      case "p":
        if (!onPictureInPictureToggle) return false;
        onPictureInPictureToggle();
        return true;
      default:
        return false;
    }
  });

  return (
    <section
      data-slot="video-controls"
      {...rest}
      className={cx("sn-video", idle && "sn-video--idle", className)}
      aria-label={L.region}
      data-status={status}
    >
      <div className="sn-video__bar">
        <VideoSeekBar current={current} duration={duration} buffered={buffered} marks={marks} onSeek={onSeek} />

        <div className="sn-video__row">
          {start}
          <Button
            variant="ghost"
            size="icon"
            className="sn-video__btn"
            aria-label={playing ? messages.pause : messages.play}
            loading={status === "buffering"}
            onClick={onPlayPause}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </Button>
          {skipSeconds > 0 && (
            <span className="sn-video__skip">
              <Button
                variant="ghost"
                size="icon"
                className="sn-video__btn"
                aria-label={L.skipBack(skipSeconds)}
                onClick={skipBack}
              >
                <SeekIcon seconds={skipSeconds} forward={false} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="sn-video__btn"
                aria-label={L.skipForward(skipSeconds)}
                onClick={skipForward}
              >
                <SeekIcon seconds={skipSeconds} forward />
              </Button>
            </span>
          )}
          <span className="sn-video__time">
            {mediaClock(current)} / {mediaClock(duration)}
          </span>

          {(onVolumeChange || onMuteToggle) && (
            <VideoVolume level={level} muted={muted} onVolumeChange={onVolumeChange} onMuteToggle={onMuteToggle} />
          )}

          <div className="sn-video__tools">
            {captionTracks && captionTracks.length > 0 && (
              <CaptionMenu
                tracks={captionTracks}
                activeKey={captionKey}
                offLabel={L.captionsOff}
                onChange={(key) => onCaptionsChange?.(key)}
              />
            )}
            {onRateChange && <RateMenu rate={rate} rates={rates} onChange={onRateChange} />}
            {actions}
            {onPictureInPictureToggle && (
              <Button
                variant="ghost"
                size="icon"
                className="sn-video__btn sn-video__pip"
                aria-label={L.pictureInPicture}
                aria-pressed={pictureInPicture}
                onClick={onPictureInPictureToggle}
              >
                <PipIcon />
              </Button>
            )}
            {onFullscreenToggle && (
              <Button
                variant="ghost"
                size="icon"
                className="sn-video__btn"
                aria-label={fullscreen ? L.exitFullscreen : L.fullscreen}
                onClick={onFullscreenToggle}
              >
                {fullscreen ? <MinimizeIcon /> : <FullscreenIcon />}
              </Button>
            )}
            {end}
          </div>
        </div>
      </div>
    </section>
  );
}
