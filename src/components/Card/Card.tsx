import { createElement, type ElementType, type HTMLAttributes, type PointerEvent, useRef } from "react";
import { cx } from "../../utils/cx";
import { useReducedMotion } from "../../utils/useReducedMotion";
import "./Card.css";

/** Tags seguras para a superfície (formulário, seção, artigo, item de lista). */
export type CardAs = "div" | "section" | "article" | "form" | "li";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** `glass` = vidro com blur (games-gallery); `solid` = superfície opaca. */
  surface?: "glass" | "solid";
  /** Eleva no hover. */
  interactive?: boolean;
  /** Inclinação 3D + spotlight seguindo o ponteiro (games-gallery / nerd-watch). */
  tilt?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  /** Elemento da superfície. Use `form`/`section` quando a semântica importa. */
  as?: CardAs;
}

const MAX_TILT = 6;

function CardRoot({
  surface = "glass",
  interactive = false,
  tilt = false,
  padding = "md",
  as = "div",
  className,
  onPointerMove,
  onPointerLeave,
  ...rest
}: CardProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const canTilt = tilt && !reduced;

  const move = (e: PointerEvent<HTMLElement>) => {
    onPointerMove?.(e);
    const el = ref.current;
    if (!canTilt || !el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--sn-rx", `${((0.5 - y) * MAX_TILT).toFixed(2)}deg`);
    el.style.setProperty("--sn-ry", `${((x - 0.5) * MAX_TILT).toFixed(2)}deg`);
    el.style.setProperty("--sn-mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--sn-my", `${(y * 100).toFixed(1)}%`);
  };
  const leave = (e: PointerEvent<HTMLElement>) => {
    onPointerLeave?.(e);
    const el = ref.current;
    if (!el) return;
    for (const p of ["--sn-rx", "--sn-ry", "--sn-mx", "--sn-my"]) el.style.removeProperty(p);
  };

  return createElement(as as ElementType, {
    ...rest,
    ref,
    className: cx(
      "sn-card",
      `sn-card--${surface}`,
      `sn-card--pad-${padding}`,
      (interactive || canTilt) && "sn-card--interactive",
      canTilt && "sn-card--tilt",
      className,
    ),
    onPointerMove: move,
    onPointerLeave: leave,
  });
}

export function CardHeader({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("sn-card__header", className)} {...rest} />;
}
export function CardTitle({ className, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cx("sn-card__title", className)} {...rest} />;
}
export function CardBody({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("sn-card__body", className)} {...rest} />;
}
export function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("sn-card__footer", className)} {...rest} />;
}
export function CardDescription({ className, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cx("sn-card__desc", className)} {...rest} />;
}
export interface CardMediaProps extends HTMLAttributes<HTMLDivElement> {
  /** Imagem de capa. Sem `src`, mostra o gradiente de assinatura do tema. */
  src?: string;
  /** Texto alternativo da imagem. Vazio = decorativa. */
  alt?: string;
  /** Altura da faixa de mídia. */
  height?: number | string;
}
export function CardMedia({ src, alt = "", height = 120, className, style, children, ...rest }: CardMediaProps) {
  return (
    <div className={cx("sn-card__media", className)} style={{ height, ...style }} {...rest}>
      {src ? <img src={src} alt={alt} /> : children}
    </div>
  );
}

/**
 * Contêiner de conteúdo, montado em partes: `Card.Media`, `Card.Header`, `Card.Title`, `Card.Description`,
 * `Card.Body` e `Card.Footer` (também exportadas como `CardHeader`, `CardTitle`...). Use só as que precisar.
 */
export const Card = /* @__PURE__ */ Object.assign(CardRoot, {
  Media: CardMedia,
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Body: CardBody,
  Footer: CardFooter,
});
