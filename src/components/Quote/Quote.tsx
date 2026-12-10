import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { type Tone, toneVar } from "../../utils/tone";
import "./Quote.css";

export interface QuoteProps extends Omit<HTMLAttributes<HTMLElement>, "cite"> {
  /** Quem disse. */
  author?: ReactNode;
  /** Cargo, obra ou data, depois do nome. */
  source?: ReactNode;
  /** URL de origem da citação (atributo `cite`). */
  cite?: string;
  /** Foto ou `Avatar` de quem disse. */
  avatar?: ReactNode;
  /** Cor do traço lateral. */
  tone?: Tone;
  /** `pull` é a frase em destaque no meio de um texto, maior. */
  variant?: "block" | "pull";
}

/** Citação com autoria, no corpo do texto ou como destaque. */
export function Quote({
  author,
  source,
  cite,
  avatar,
  tone = "accent",
  variant = "block",
  className,
  style,
  children,
  ...rest
}: QuoteProps) {
  return (
    <figure
      data-slot="quote"
      className={cx("sn-quote", `sn-quote--${variant}`, className)}
      style={{ borderInlineStartColor: toneVar(tone), ...style }}
      {...rest}
    >
      <blockquote className="sn-quote__text" cite={cite}>
        {children}
      </blockquote>
      {(author || source) && (
        <figcaption className="sn-quote__by">
          {avatar}
          <span>
            {author && <span className="sn-quote__author">{author}</span>}
            {source && <span className="sn-quote__source">{source}</span>}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
