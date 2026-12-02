import { type HTMLAttributes, type ReactNode, useRef } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import { type StickyOffset, useHeroCollapse } from "./collapse";
import "./Hero.css";

export interface HeroProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "className"> {
  title: string;
  /** Linha de metadados (gênero, ano, horas…). */
  meta?: ReactNode;
  /** Botões de ação. */
  actions?: ReactNode;
  /** Imagem de fundo desfocada; sem ela, usa o ambiente do tema. */
  backdrop?: string;
  /** Luz de fundo (halo) vinda do `backdrop`, no canto da faixa. Sem `backdrop`, não faz nada. */
  ambient?: boolean;
  /**
   * Quantidade de slides do destaque. Com mais de um, mostra a paginação; o conteúdo do slide
   * continua com o chamador (ex.: trocar `key` e os textos a cada `onSlideChange`).
   */
  slides?: number;
  /** Slide atual, de 0 até `slides - 1`. Padrão 0. */
  slideIndex?: number;
  /** Chamado com o índice ao trocar de slide por ponto ou seta. */
  onSlideChange?: (index: number) => void;
  /** Pontos de paginação (quando há `slides`). Padrão `true`. */
  dots?: boolean;
  /** Setas anterior e próxima, nas pontas da paginação. Padrão `false`. */
  arrows?: boolean;
  /** Conteúdo à direita (capa, anel de progresso). */
  aside?: ReactNode;
  /** Capa ao lado do título, ex.: `<Artwork />`. */
  poster?: ReactNode;
  /** Conteúdo sob os metadados, ex.: sinopse. */
  children?: ReactNode;
  /**
   * Fica sticky e encolhe com o scroll até sobrar uma faixa de `collapsedHeight` px.
   * Expõe o progresso 0..1 em `--sn-hero-p` e ganha `sn-hero--collapsed` no fim.
   */
  collapsible?: boolean;
  /** Altura da faixa que continua visível quando recolhido. */
  collapsedHeight?: number;
  /** Distância do topo em px (ex.: altura da barra do app), ou função que a mede. */
  stickyOffset?: StickyOffset;
  /** Elemento do título. Use `h2` quando a página já tem outro `h1` (ex.: destaque dentro de uma tela). */
  titleAs?: "h1" | "h2";
  className?: string;
}

/** A partir daqui o título usa a escala menor: 28 caracteres ou uma palavra de 12 já não cabem na escala cheia. */
export const isLongHeroTitle = (title: string): boolean =>
  title.length > 28 || title.split(" ").some((w) => w.length > 12);

/** Destaque de página com título que sobe palavra por palavra (games-gallery). */
export function Hero({
  title,
  meta,
  actions,
  backdrop,
  ambient = false,
  slides,
  slideIndex = 0,
  onSlideChange,
  dots = true,
  arrows = false,
  aside,
  poster,
  children,
  collapsible = false,
  collapsedHeight = 132,
  stickyOffset,
  titleAs: Title = "h1",
  className,
  ...rest
}: HeroProps) {
  const root = useRef<HTMLElement>(null);
  const collapsed = useHeroCollapse(root, collapsible, collapsedHeight, stickyOffset);
  const { messages: msg } = useSonido();
  const count = slides ?? 0;
  const paged = count > 1;
  const go = (i: number) => onSlideChange?.(Math.min(count - 1, Math.max(0, i)));
  const pager = paged && (dots || arrows) && (
    <div className="sn-hero__pager">
      {arrows && (
        <button
          type="button"
          className="sn-hero__arrow"
          aria-label={msg.previous}
          disabled={slideIndex <= 0}
          onClick={() => go(slideIndex - 1)}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden className="sn-flip-rtl">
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
      )}
      {dots &&
        Array.from({ length: count }, (_, i) => (
          <button
            // biome-ignore lint/suspicious/noArrayIndexKey: slides são uma sequência fixa de índices
            key={i}
            type="button"
            className="sn-hero__dot"
            aria-label={msg.page(i + 1)}
            aria-current={i === slideIndex ? "true" : undefined}
            onClick={() => go(i)}
          />
        ))}
      {arrows && (
        <button
          type="button"
          className="sn-hero__arrow"
          aria-label={msg.next}
          disabled={slideIndex >= count - 1}
          onClick={() => go(slideIndex + 1)}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden className="sn-flip-rtl">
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
      )}
    </div>
  );
  const heading = (
    <Title className={cx("sn-hero__title", isLongHeroTitle(title) && "sn-hero__title--long")} aria-label={title}>
      {title.split(" ").map((w, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: palavras na ordem fixa
        <span key={i} aria-hidden style={{ animationDelay: `${i * 70}ms` }}>
          {w}&nbsp;
        </span>
      ))}
    </Title>
  );
  return (
    <section
      data-slot="hero"
      {...rest}
      ref={root}
      className={cx("sn-hero", collapsible && "sn-hero--collapsible", collapsed && "sn-hero--collapsed", className)}
    >
      <div className="sn-hero__backdrop" aria-hidden>
        {backdrop ? <img src={backdrop} alt="" /> : <div className="sn-hero__ambient" />}
      </div>
      {ambient && backdrop && (
        <div className="sn-hero__halo" aria-hidden>
          <img src={backdrop} alt="" />
        </div>
      )}
      <div className="sn-hero__shade" aria-hidden />
      <div className="sn-hero__copy">
        {poster ? (
          <div className="sn-hero__lead">
            <div className="sn-hero__poster">{poster}</div>
            {heading}
          </div>
        ) : (
          heading
        )}
        {meta && <div className="sn-hero__meta">{meta}</div>}
        {children && <div className="sn-hero__body">{children}</div>}
        {actions && <div className="sn-hero__actions">{actions}</div>}
        {pager}
      </div>
      {aside && <div className="sn-hero__aside">{aside}</div>}
    </section>
  );
}
