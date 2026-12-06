import { type HTMLAttributes, useLayoutEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { Avatar } from "../Avatar";
import { useSonido } from "../SonidoProvider";
import "./TestimonialWall.css";

export interface TestimonialItem {
  quote: string;
  name: string;
  role?: string;
  company?: string;
  /** Foto (URL); sem ela, iniciais sobre cor suave. */
  avatar?: string;
  /** Nota de 1 a 5, com estrelas. */
  rating?: number;
  /** Selo de cliente verificado ao lado do nome. */
  verified?: boolean;
}

export interface TestimonialWallProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  items: TestimonialItem[];
  /** Máximo de colunas em largura cheia; a parede cai para 2 e 1 conforme a própria largura. */
  columns?: 1 | 2 | 3;
  /** Velocidade em px/s da primeira coluna; as outras variam em ritmo e direção. */
  speed?: number;
  /** Para a coluna sob o mouse (e sempre para com o teclado). */
  pauseOnHover?: boolean;
  /** Nome acessível da parede. */
  label?: string;
  /** Altura da parede (número em px ou valor CSS). */
  height?: number | string;
}

const SPEED_FACTORS = [1, 0.85, 1.15];

const STAR_POSITIONS = [0, 1, 2, 3, 4];

function Stars({ rating, label }: { rating: number; label: string }) {
  const full = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span className="sn-twall__stars" role="img" aria-label={label}>
      {STAR_POSITIONS.map((pos) => (
        <svg
          key={pos}
          viewBox="0 0 24 24"
          width="13"
          height="13"
          aria-hidden
          className={cx("sn-twall__star", pos < full && "sn-twall__star--on")}
        >
          <path
            d="M12 2.5l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.7l-6 3.2 1.3-6.7-5-4.7 6.8-.8Z"
            fill={pos < full ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </span>
  );
}

function TestimonialCard({ item, duplicate }: { item: TestimonialItem; duplicate?: boolean }) {
  const { messages } = useSonido();
  const who = [item.role, item.company].filter(Boolean).join(" · ");
  return (
    <figure className="sn-twall__card">
      {item.rating ? <Stars rating={item.rating} label={messages.ratedOutOf(item.rating)} /> : null}
      <blockquote className="sn-twall__quote">{item.quote}</blockquote>
      <figcaption className="sn-twall__cap">
        <Avatar name={item.name} src={item.avatar} size={36} />
        <span className="sn-twall__who">
          <span className="sn-twall__name">
            {item.name}
            {item.verified && (
              <>
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  className="sn-twall__verified"
                >
                  <circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" opacity="0.18" />
                  <path d="m8.5 12.2 2.3 2.3 4.7-4.9" />
                </svg>
                <span className="sn-visually-hidden">
                  ({duplicate ? messages.verifiedCustomer : messages.verifiedCustomer})
                </span>
              </>
            )}
          </span>
          {who && <span className="sn-twall__role">{who}</span>}
        </span>
      </figcaption>
    </figure>
  );
}

/** Parede de depoimentos: colunas que rolam em direções alternadas e param ao passar o mouse ou focar. */
export function TestimonialWall({
  items,
  columns = 3,
  speed = 28,
  pauseOnHover = true,
  label,
  height = 600,
  className,
  style,
  ...rest
}: TestimonialWallProps) {
  const { messages } = useSonido();
  const rootRef = useRef<HTMLElement>(null);
  const trackRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [colCount, setColCount] = useState<number>(columns);
  const [durations, setDurations] = useState<number[]>([]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measureCols = () => {
      const w = root.clientWidth;
      setColCount(Math.min(columns, items.length || 1, w < 480 ? 1 : w < 740 ? 2 : columns));
    };
    measureCols();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measureCols) : null;
    ro?.observe(root);
    return () => ro?.disconnect();
  }, [columns, items.length]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: remedir a duração quando colunas, itens ou velocidade mudam
  useLayoutEffect(() => {
    const measure = () => {
      const next = trackRefs.current.map((track, c) => {
        if (!track) return 0;
        const half = track.scrollHeight / 2;
        const effSpeed = Math.max(1, speed * (SPEED_FACTORS[c % 3] ?? 1));
        return half > 0 ? half / effSpeed : 0;
      });
      setDurations((prev) =>
        prev.length === next.length && prev.every((v, i) => Math.abs(v - next[i]) < 0.01) ? prev : next,
      );
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    trackRefs.current.forEach((t) => {
      if (t) ro?.observe(t);
    });
    return () => ro?.disconnect();
  }, [colCount, items, speed]);

  if (!items.length) {
    return (
      <section
        data-slot="testimonial-wall"
        aria-label={label ?? messages.testimonialsLabel}
        className={cx("sn-twall", className)}
        style={style}
        {...rest}
      >
        <p className="sn-twall__empty">{messages.noTestimonials}</p>
      </section>
    );
  }

  const cols = Array.from({ length: colCount }, (_, c) => items.filter((_, i) => i % colCount === c)).filter(
    (c) => c.length,
  );

  return (
    <section
      ref={rootRef}
      data-slot="testimonial-wall"
      aria-label={label ?? messages.testimonialsLabel}
      className={cx("sn-twall", pauseOnHover && "sn-twall--pause", className)}
      style={{ height, ...style }}
      {...rest}
    >
      <div className="sn-twall__cols" style={{ gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))` }}>
        {cols.map((colItems, c) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: coluna em posição fixa da parede
          <div key={c} className="sn-twall__col">
            <div
              ref={(el) => {
                trackRefs.current[c] = el;
              }}
              className={cx("sn-twall__track", c % 2 === 1 && "sn-twall__track--reverse")}
              style={durations[c] ? { animationDuration: `${durations[c]}s` } : undefined}
            >
              {[false, true].map((dup) => (
                <div
                  key={String(dup)}
                  className="sn-twall__group"
                  aria-hidden={dup || undefined}
                  inert={dup || undefined}
                >
                  {colItems.map((item) => (
                    <TestimonialCard key={`${item.name}:${item.quote}`} item={item} duplicate={dup} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
