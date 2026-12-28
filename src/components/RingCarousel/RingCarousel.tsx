import { type CSSProperties, type HTMLAttributes, type ReactNode, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./RingCarousel.css";

export interface RingCarouselProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "children"> {
  /** Nome do carrossel. */
  label: string;
  /** Cartões dispostos no anel. De 5 a 10 ficam melhor. */
  items: ReactNode[];
  /** Cartão da frente (controlado). */
  index?: number;
  onChange?: (index: number) => void;
  /** Largura de cada cartão em px. */
  itemWidth?: number;
}

/** Carrossel em anel 3D: arraste, use as setas ou toque num cartão para trazê-lo à frente. */
export function RingCarousel({
  label,
  items,
  index,
  onChange,
  itemWidth = 200,
  className,
  style,
  ...rest
}: RingCarouselProps) {
  const { messages } = useSonido();
  const [inner, setInner] = useState(0);
  const startX = useRef<number | null>(null);
  const dragged = useRef(false);
  const n = Math.max(1, items.length);
  // `turn` não volta a zero na volta completa: o anel segue no mesmo sentido.
  const [turn, setTurn] = useState(0);
  const current = (((index ?? inner) % n) + n) % n;
  const half = Math.floor(n / 2);
  const delta = ((((current - turn + half) % n) + n) % n) - half;
  if (delta !== 0) setTurn(turn + delta);
  const radius = Math.round(itemWidth / 2 / Math.tan(Math.PI / Math.max(3, n))) + 16;
  const step = 360 / n;
  const facing = (i: number) => {
    const relative = (((((i - turn) * step) % 360) + 540) % 360) - 180;
    return Math.abs(relative) < 90;
  };
  const go = (next: number) => {
    const wrapped = ((next % n) + n) % n;
    setInner(wrapped);
    onChange?.(wrapped);
  };
  return (
    <section
      data-slot="ring-carousel"
      className={cx("sn-ring3d", className)}
      aria-label={label}
      aria-roledescription="carousel"
      style={
        {
          "--sn-ring-width": `${itemWidth}px`,
          "--sn-ring-radius": `${radius}px`,
          "--sn-ring-angle": `${(-360 / n) * turn}deg`,
          ...style,
        } as CSSProperties
      }
      {...rest}
    >
      <div
        className="sn-ring3d__stage"
        role="group"
        aria-label={label}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: as setas do teclado giram o anel
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          if ((e.target as HTMLElement).closest("input, textarea, select, [contenteditable]")) return;
          e.preventDefault();
          go(current + (e.key === "ArrowRight" ? 1 : -1));
        }}
        onPointerDown={(e) => {
          startX.current = e.clientX;
          dragged.current = false;
        }}
        onPointerUp={(e) => {
          const from = startX.current;
          startX.current = null;
          if (from === null) return;
          const moved = e.clientX - from;
          if (Math.abs(moved) <= 40) return;
          dragged.current = true;
          go(current + (moved < 0 ? 1 : -1));
        }}
      >
        <ul className="sn-ring3d__ring">
          {items.map((item, i) => (
            <li
              // biome-ignore lint/suspicious/noArrayIndexKey: os cartões não têm identidade além da posição
              key={i}
              className={cx("sn-ring3d__item", i === current && "sn-ring3d__item--front")}
              style={{ "--sn-ring-i": `${(360 / n) * i}deg` } as CSSProperties}
            >
              <div inert={i !== current}>{item}</div>
              {i !== current && (
                // Fora da ordem do Tab: pelo teclado, as setas e os botões abaixo fazem o mesmo.
                <button
                  type="button"
                  tabIndex={-1}
                  className={cx("sn-ring3d__pick", !facing(i) && "sn-ring3d__pick--back")}
                  aria-label={`${i + 1}/${items.length}`}
                  // O arrasto que começou aqui já navegou.
                  onClick={() => {
                    if (!dragged.current) go(i);
                  }}
                />
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="sn-ring3d__nav">
        <button
          type="button"
          className="sn-ring3d__button"
          aria-label={messages.previous}
          onClick={() => go(current - 1)}
        >
          ‹
        </button>
        <span className="sn-ring3d__count" aria-live="polite">
          {current + 1}/{items.length}
        </span>
        <button type="button" className="sn-ring3d__button" aria-label={messages.next} onClick={() => go(current + 1)}>
          ›
        </button>
      </div>
    </section>
  );
}
