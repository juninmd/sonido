import { type HTMLAttributes, type ReactNode, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./FlipCard.css";

export interface FlipCardProps extends HTMLAttributes<HTMLDivElement> {
  front: ReactNode;
  back: ReactNode;
}

/** Cartão de duas faces que vira por botão. A face escondida sai do foco e do leitor de tela. */
export function FlipCard({ front, back, className, ...rest }: FlipCardProps) {
  const { messages } = useSonido();
  const [flipped, setFlipped] = useState(false);
  return (
    <div data-slot="flip-card" className={cx("sn-flip", flipped && "sn-flip--back", className)} {...rest}>
      <div className="sn-flip__inner">
        <div className="sn-flip__face" inert={flipped} aria-hidden={flipped || undefined}>
          {front}
        </div>
        <div className="sn-flip__face sn-flip__face--back" inert={!flipped} aria-hidden={!flipped || undefined}>
          {back}
        </div>
      </div>
      <button type="button" className="sn-flip__button" aria-pressed={flipped} onClick={() => setFlipped(!flipped)}>
        {messages.flipCard}
      </button>
    </div>
  );
}
