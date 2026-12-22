import { Children, type HTMLAttributes, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useReducedMotion } from "../../utils/useReducedMotion";
import "./Carousel.css";
import { useSonido } from "../SonidoProvider";

export interface CarouselProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "className"> {
  /** Título da faixa (também rotula a região). */
  title: string;
  /** Ícone decorativo antes do título. */
  icon?: ReactNode;
  /** Ação no cabeçalho, ex.: "Ver tudo". */
  action?: ReactNode;
  children: ReactNode;
  /** Largura de cada item. */
  itemWidth?: number;
  /**
   * Mostra o conteúdo em bloco, sem trilho nem setas. Use quando o conteúdo é um único estado
   * (vazio, erro, esqueleto) que precisa ocupar a largura toda.
   */
  fill?: boolean;
  /**
   * `auto` alinha os itens ao topo: cartões de alturas diferentes não se esticam até a mais alta.
   * `stretch` (padrão) iguala a altura dos itens.
   */
  rail?: "stretch" | "auto";
  /** Texto mostrado quando não há itens. Sem ele, a faixa vazia fica sem texto. */
  emptyLabel?: ReactNode;
  className?: string;
}

/** Faixa horizontal com scroll-snap e setas que rolam uma página (nerd-watch). */
export function Carousel({
  title,
  icon,
  action,
  children,
  itemWidth = 160,
  fill = false,
  rail: railAlign = "stretch",
  emptyLabel,
  className,
  ...rest
}: CarouselProps) {
  const { messages: msg } = useSonido();
  const reduced = useReducedMotion();
  const rail = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  // Sem itens e com texto de vazio, a faixa vira um bloco simples: sem trilho nem setas inúteis.
  const empty = emptyLabel !== undefined && Children.toArray(children).length === 0;
  const bare = fill || empty;

  const update = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    // Em RTL o scrollLeft é negativo; o valor absoluto mede o quanto andou desde o início.
    const x = Math.abs(el.scrollLeft);
    const start = x <= 2;
    const end = x + el.clientWidth >= el.scrollWidth - 2;
    setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
  }, []);

  // O trilho só existe quando `bare` é falso, e o conteúdo muda com `children`: reobserva e recalcula nessas trocas.
  // biome-ignore lint/correctness/useExhaustiveDependencies: `bare` e `children` disparam a reobservação do trilho
  useEffect(() => {
    update();
    const el = rail.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update, bare, children]);

  const page = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollBy({
      left: rtl * dir * Math.max(itemWidth, el.clientWidth * 0.85),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section
      data-slot="carousel"
      {...rest}
      className={cx("sn-carousel", bare && "sn-carousel--fill", className)}
      aria-label={title}
      style={{ ...rest.style, ["--sn-item-w" as string]: `${itemWidth}px` }}
    >
      <header className="sn-carousel__head">
        <h3 className="sn-carousel__title">
          {icon && (
            <span className="sn-carousel__icon" aria-hidden>
              {icon}
            </span>
          )}
          {title}
        </h3>
        {action}
        {!bare && (
          <div className="sn-carousel__nav">
            <button
              type="button"
              className="sn-carousel__btn"
              aria-label={msg.previous}
              disabled={edges.start}
              onClick={() => page(-1)}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden className="sn-flip-rtl">
                <path
                  d="m15 6-6 6 6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              className="sn-carousel__btn"
              aria-label={msg.next}
              disabled={edges.end}
              onClick={() => page(1)}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden className="sn-flip-rtl">
                <path
                  d="m9 6 6 6-6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        )}
      </header>
      {bare ? (
        <div className="sn-carousel__fill">{empty ? <p className="sn-carousel__empty">{emptyLabel}</p> : children}</div>
      ) : (
        <div
          ref={rail}
          className={cx("sn-carousel__rail", railAlign === "auto" && "sn-carousel__rail--auto")}
          onScroll={update}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: trilho rolável precisa de foco pelo teclado (axe)
          tabIndex={0}
          role="group"
          aria-label={`${title}: ${msg.carouselHint}`}
        >
          {children}
        </div>
      )}
    </section>
  );
}
