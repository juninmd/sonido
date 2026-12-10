import { type HTMLAttributes, type KeyboardEvent, type PointerEvent, type ReactNode, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./CoverFlow.css";

export interface CoverFlowItem {
  id: string;
  title: string;
  content: ReactNode;
}

export interface CoverFlowProps extends HTMLAttributes<HTMLElement> {
  items: CoverFlowItem[];
  /** Nome da coleção. */
  label: string;
}

/** Carrossel em perspectiva: o item do meio fica de frente e os vizinhos inclinados. Setas, teclado e arrasto. */
export function CoverFlow({ items, label, className, onKeyDown: outerKeyDown, ...rest }: CoverFlowProps) {
  const { messages } = useSonido();
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const last = items.length - 1;
  const current = Math.min(index, Math.max(0, last));
  const go = (to: number) => setIndex(Math.min(last, Math.max(0, to)));
  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    outerKeyDown?.(e);
    if (e.defaultPrevented || (e.target as HTMLElement).closest("input, textarea, select, [contenteditable]")) return;
    if (e.key === "ArrowLeft") go(current - 1);
    else if (e.key === "ArrowRight") go(current + 1);
    else return;
    e.preventDefault();
  };
  const onPointerUp = (e: PointerEvent) => {
    const dx = start.current === null ? 0 : e.clientX - start.current;
    start.current = null;
    if (Math.abs(dx) > 40) go(current - Math.sign(dx));
  };
  return (
    <section
      data-slot="cover-flow"
      className={cx("sn-coverflow", className)}
      aria-label={label}
      aria-roledescription="carousel"
      onKeyDown={onKeyDown}
      {...rest}
    >
      <div
        className="sn-coverflow__stage"
        onPointerDown={(e) => {
          start.current = e.clientX;
        }}
        onPointerUp={onPointerUp}
      >
        {items.map((item, i) => {
          const off = i - current;
          return (
            <div
              key={item.id}
              className="sn-coverflow__card"
              inert={off !== 0}
              aria-hidden={off !== 0 || undefined}
              style={{
                transform: `translateX(${off * 55}%) translateZ(${off ? -140 : 0}px) rotateY(${Math.sign(off) * -42}deg)`,
                zIndex: items.length - Math.abs(off),
                opacity: Math.abs(off) > 2 ? 0 : 1,
              }}
            >
              {item.content}
            </div>
          );
        })}
      </div>
      <div className="sn-coverflow__nav">
        <button
          type="button"
          aria-label={messages.previous}
          aria-disabled={current === 0}
          onClick={() => go(current - 1)}
        >
          ‹
        </button>
        <span aria-live="polite">
          {items[current]?.title} · {messages.progressOf(current + 1, items.length)}
        </span>
        <button
          type="button"
          aria-label={messages.next}
          aria-disabled={current === last}
          onClick={() => go(current + 1)}
        >
          ›
        </button>
      </div>
    </section>
  );
}
