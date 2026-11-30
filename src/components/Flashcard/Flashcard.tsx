import { type ReactNode, useState } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./Flashcard.css";

export interface FlashcardProps {
  /** Página da frente (a pergunta ou a palavra). */
  front: ReactNode;
  /** Verso (a resposta ou a tradução). */
  back: ReactNode;
  /** Controla o verso; sem isso, o cartão alterna sozinho. */
  flipped?: boolean;
  onFlip?: (flipped: boolean) => void;
  /** Com `onAnswer`, o verso mostra "Ainda não" e "Aprendi". */
  onAnswer?: (known: boolean) => void;
  /** Nome acessível do cartão (ex.: a palavra estudada). */
  label: string;
  className?: string;
}

/**
 * Cartão de estudo com frente e verso (FlashcardsPage do pobre-lingo). O verso só aparece depois
 * de virar; a autoavaliação é opcional e volta pelo `onAnswer`.
 */
export function Flashcard({ front, back, flipped, onFlip, onAnswer, label, className }: FlashcardProps) {
  const { messages } = useSonido();
  const [inner, setInner] = useState(false);
  const shown = flipped ?? inner;

  const flip = (next: boolean) => {
    if (flipped === undefined) setInner(next);
    onFlip?.(next);
  };

  return (
    <div className={cx("sn-flashcard", className)} data-flipped={shown || undefined}>
      <button
        type="button"
        className="sn-flashcard__face"
        aria-label={`${messages.flip}: ${label}`}
        aria-pressed={shown}
        onClick={() => flip(!shown)}
      >
        <span className="sn-flashcard__hint">{messages.flip}</span>
        <span className="sn-flashcard__body">{shown ? back : front}</span>
      </button>
      {shown && onAnswer && (
        <div className="sn-flashcard__actions">
          <Button variant="secondary" appearance="outline" onClick={() => onAnswer(false)}>
            {messages.learning}
          </Button>
          <Button onClick={() => onAnswer(true)}>{messages.known}</Button>
        </div>
      )}
    </div>
  );
}
