import { useState } from "react";
import { formatElapsed } from "../../utils/format";
import type { Tone } from "../../utils/tone";
import { Artwork } from "../Artwork";
import { Button } from "../Button";
import { Equalizer } from "../LiveBadge";
import { Slider } from "../Slider";
import { useSonido } from "../SonidoProvider";
import { ActivityCard } from "./ActivityCard";
import { ActivityIcons as I } from "./icons";
import { useTicker } from "./useTicker";

/* ---------- Player ---------- */

export interface PlayerCardProps {
  title: string;
  artist: string;
  /** Capa; sem ela, um gradiente derivado do título. */
  cover?: string;
  /** Duração em segundos. */
  duration: number;
  /** Posição inicial em segundos. */
  defaultPosition?: number;
  defaultPlaying?: boolean;
  onPrev?: () => void;
  onNext?: () => void;
  onPlayingChange?: (playing: boolean) => void;
  /** Mostra o botão de transmitir. */
  onCast?: () => void;
  tone?: Tone;
  className?: string;
}

/** O que está tocando: capa, equalizador, posição da faixa e controles. */
export function PlayerCard({
  title,
  artist,
  cover,
  duration,
  defaultPosition = 0,
  defaultPlaying = true,
  onPrev,
  onNext,
  onPlayingChange,
  onCast,
  tone = "accent",
  className,
}: PlayerCardProps) {
  const { messages: msg } = useSonido();
  const [pos, setPos] = useState(defaultPosition);
  const [playing, setPlaying] = useState(defaultPlaying);
  useTicker(playing, () => {
    setPos((p) => (p + 1 >= duration ? 0 : p + 1));
  });
  const toggle = () => {
    setPlaying(!playing);
    onPlayingChange?.(!playing);
  };
  return (
    <ActivityCard
      data-slot="player-card"
      size="expanded"
      tone={tone}
      className={className}
      leading={
        <div className="sn-activity__cover">
          <Artwork title={title} src={cover} ratio="square" />
        </div>
      }
      title={title}
      subtitle={artist}
      trailing={<Equalizer active={playing} color="var(--sn-activity-tone)" />}
    >
      <Slider
        label="Posição"
        value={pos}
        max={duration}
        onChange={setPos}
        format={(n) => `${formatElapsed(n)} de ${formatElapsed(duration)}`}
      />
      <div className="sn-activity__controls">
        <Button size="icon" variant="ghost" aria-label={msg.previous} onClick={onPrev}>
          {I.prev()}
        </Button>
        <Button size="icon" variant="secondary" aria-label={playing ? msg.pause : msg.play} onClick={toggle}>
          {playing ? I.pause() : I.play()}
        </Button>
        <Button size="icon" variant="ghost" aria-label={msg.next} onClick={onNext}>
          {I.next()}
        </Button>
        {onCast && (
          <Button size="icon" variant="ghost" className="sn-activity__cast" aria-label={msg.cast} onClick={onCast}>
            {I.cast()}
          </Button>
        )}
      </div>
    </ActivityCard>
  );
}
