import type { CSSProperties, HTMLAttributes } from "react";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import { MuteIcon, VolumeIcon } from "./icons";

export interface VideoVolumeProps extends Omit<HTMLAttributes<HTMLElement>, "onVolumeChange"> {
  /** Volume efetivo, de 0 a 1 (zero quando mudo). */
  level: number;
  muted: boolean;
  onVolumeChange?: (volume: number) => void;
  onMuteToggle?: () => void;
}

/** Mudo e barra de volume. Some no celular, onde o volume é o do aparelho (ver CSS). */
export function VideoVolume({ level, muted, onVolumeChange, onMuteToggle, ...rest }: VideoVolumeProps) {
  const { messages } = useSonido();
  const percent = Math.round(level * 100);
  return (
    <div data-slot="video-volume" {...rest} className="sn-video__volume">
      {onMuteToggle && (
        <Button
          variant="ghost"
          size="icon"
          className="sn-video__btn"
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
          className="sn-video__vol"
          min={0}
          max={100}
          step={1}
          value={percent}
          aria-label={messages.volume}
          aria-valuetext={`${percent}%`}
          style={{ "--sn-video-vol": `${percent}%` } as CSSProperties}
          onChange={(e) => {
            const next = Number(e.target.value) / 100;
            // Mexer no volume com mudo ligado tira o mudo; arrastar até zero continua mudo.
            if (muted && next > 0) onMuteToggle?.();
            onVolumeChange(next);
          }}
        />
      )}
    </div>
  );
}
