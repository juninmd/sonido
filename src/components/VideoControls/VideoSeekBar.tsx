import type { CSSProperties, HTMLAttributes } from "react";
import { mediaClock } from "../MediaControls/MediaControls";
import { useSonido } from "../SonidoProvider";
import type { VideoMark } from "./VideoControls";

/** Resolução da busca: a posição vai de 0 a 1000 no range, independente da duração. */
export const SEEK_RESOLUTION = 1000;

export const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
/** Porcentagem de `part` em `whole`, com três casas para o CSS não carregar ruído de ponto flutuante. */
export const percent = (part: number, whole: number) =>
  whole > 0 ? Math.round(clamp(part / whole, 0, 1) * 100_000) / 1000 : 0;

export interface VideoSeekBarProps extends HTMLAttributes<HTMLElement> {
  current: number;
  duration: number;
  buffered?: number;
  marks: VideoMark[];
  onSeek: (seconds: number) => void;
}

/**
 * Trilho da posição: carregado (`--sn-video-buf`), tocado (`--sn-video-pct`) e marcas de pular.
 * Um `<input type="range">` por cima leva o teclado e o ponteiro.
 */
export function VideoSeekBar({ current, duration, buffered, marks, onSeek, ...rest }: VideoSeekBarProps) {
  const { messages } = useSonido();
  return (
    <div
      data-slot="video-seek-bar"
      {...rest}
      className="sn-video__track"
      style={
        {
          ...rest.style,
          "--sn-video-pct": `${percent(current, duration)}%`,
          "--sn-video-buf": `${percent(buffered ?? 0, duration)}%`,
        } as CSSProperties
      }
    >
      <span className="sn-video__rail" aria-hidden />
      <span className="sn-video__buffered" aria-hidden />
      <span className="sn-video__played" aria-hidden />
      {duration > 0 &&
        marks.map((m) => (
          <span
            key={`${m.kind}:${m.start}`}
            className={`sn-video__mark sn-video__mark--${m.kind}`}
            aria-hidden
            style={{
              insetInlineStart: `${percent(m.start, duration)}%`,
              width: `${percent(m.end - m.start, duration)}%`,
            }}
          />
        ))}
      <input
        type="range"
        className="sn-video__seekbar"
        min={0}
        max={SEEK_RESOLUTION}
        step={1}
        value={Math.round(percent(current, duration) * (SEEK_RESOLUTION / 100))}
        aria-label={messages.seek}
        aria-valuetext={`${mediaClock(current)} / ${mediaClock(duration)}`}
        disabled={duration <= 0}
        onChange={(e) => onSeek((Number(e.target.value) / SEEK_RESOLUTION) * duration)}
      />
    </div>
  );
}
