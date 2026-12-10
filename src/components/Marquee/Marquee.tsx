import { type CSSProperties, type HTMLAttributes, type ReactNode, useLayoutEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useReducedMotion } from "../../utils/useReducedMotion";
import { useSonido } from "../SonidoProvider";
import "./Marquee.css";

export interface MarqueeProps extends HTMLAttributes<HTMLElement> {
  /** Itens da faixa. */
  children: ReactNode;
  /** Sentido do movimento. `up` e `down` exigem uma altura na raiz. */
  direction?: "left" | "right" | "up" | "down";
  /** Velocidade em px/s, igual em qualquer tamanho. */
  speed?: number;
  /** Para com o mouse em cima. */
  pauseOnHover?: boolean;
  /** Mostra o botão de pausar (WCAG 2.2.2 pede um jeito de parar o que se move sozinho). */
  pausable?: boolean;
}

/** Faixa infinita de qualquer conteúdo, horizontal ou vertical. Vira lista estática com movimento reduzido. */
export function Marquee({
  children,
  direction = "left",
  speed = 40,
  pauseOnHover = true,
  pausable = true,
  className,
  ...rest
}: MarqueeProps) {
  const { messages } = useSonido();
  const group = useRef<HTMLDivElement>(null);
  const [seconds, setSeconds] = useState(30);
  const [paused, setPaused] = useState(false);
  const vertical = direction === "up" || direction === "down";
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const el = group.current;
    if (!el || speed <= 0) return;
    const measure = () => {
      const size = vertical ? el.scrollHeight : el.scrollWidth;
      if (size) setSeconds(size / speed);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [speed, vertical]);

  return (
    <section
      data-slot="marquee"
      className={cx(
        "sn-marquee",
        vertical && "sn-marquee--vertical",
        (direction === "right" || direction === "down") && "sn-marquee--reverse",
        pauseOnHover && "sn-marquee--hover",
        paused && "sn-marquee--paused",
        className,
      )}
      {...rest}
    >
      <div
        className="sn-marquee__viewport"
        // Parada, a faixa vira rolagem: o teclado precisa alcançá-la (WCAG 2.1.1).
        tabIndex={reduced ? 0 : undefined}
      >
        <div className="sn-marquee__track" style={{ "--sn-marquee-time": `${seconds}s` } as CSSProperties}>
          <div ref={group} className="sn-marquee__group">
            {children}
          </div>
          <div className="sn-marquee__group sn-marquee__group--copy" aria-hidden="true" inert>
            {children}
          </div>
        </div>
      </div>
      {pausable && (
        <button
          type="button"
          className="sn-marquee__toggle"
          aria-pressed={paused}
          aria-label={messages.pauseMotion}
          onClick={() => setPaused((p) => !p)}
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M8 5l11 7-11 7z" : "M7 5h3v14H7zM14 5h3v14h-3z"} />
          </svg>
        </button>
      )}
    </section>
  );
}
