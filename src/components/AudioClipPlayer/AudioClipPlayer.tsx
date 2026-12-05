import { type HTMLAttributes, type ReactNode, useEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./AudioClipPlayer.css";

export interface AudioClipPlayerProps
  extends Omit<HTMLAttributes<HTMLElement>, "onRateChange" | "onPlay" | "onPause" | "className"> {
  src: string;
  /** Nome acessível do áudio (ex.: "Frase em inglês: ..."). */
  label: string;
  /** Velocidades em ciclo. Padrão `[1, 0.75]`. */
  rates?: number[];
  /** Fonte ou licença do trecho, exibida abaixo do player. */
  attribution?: ReactNode;
  onRateChange?: (rate: number) => void;
  onPlay?: () => void;
  onPause?: () => void;
  className?: string;
}

/**
 * Player de um trecho curto (SentenceAudioPlayer do pobre-lingo): áudio nativo com controles e
 * um botão que alterna a velocidade de reprodução.
 */
export function AudioClipPlayer({
  src,
  label,
  rates = [1, 0.75],
  attribution,
  onRateChange,
  onPlay,
  onPause,
  className,
  ...rest
}: AudioClipPlayerProps) {
  const { messages } = useSonido();
  const audio = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const list = rates.length ? rates : [1];
  const rate = list[index % list.length] as number;

  // Aplica a velocidade atual ao <audio> na montagem e ao trocar de rate.
  // `src` fica nas dependências: trocar o src recarrega o elemento, que volta a 1×.
  // biome-ignore lint/correctness/useExhaustiveDependencies: src é gatilho de reaplicação, não entra no corpo
  useEffect(() => {
    if (audio.current) audio.current.playbackRate = rate;
  }, [rate, src]);

  const cycle = () => {
    const next = list[(index + 1) % list.length] as number;
    setIndex((i) => (i + 1) % list.length);
    onRateChange?.(next);
  };

  return (
    <div data-slot="audio-clip-player" {...rest} className={cx("sn-clip", className)}>
      {/* biome-ignore lint/a11y/useMediaCaption: trecho curto de áudio, sem faixa de legenda disponível */}
      <audio
        ref={audio}
        className="sn-clip__audio"
        src={src}
        controls
        preload="none"
        aria-label={label}
        onPlay={onPlay}
        onPause={onPause}
        onEnded={() => onPause?.()}
      />
      <div className="sn-clip__row">
        <Button
          variant="secondary"
          appearance="outline"
          size="sm"
          onClick={cycle}
          aria-label={`${messages.speed}: ${rate}×`}
        >
          {rate}×
        </Button>
        {attribution && <span className="sn-clip__attribution">{attribution}</span>}
      </div>
    </div>
  );
}
