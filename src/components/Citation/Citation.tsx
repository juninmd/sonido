import { type HTMLAttributes, useId, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./Citation.css";

export interface CitationProps extends HTMLAttributes<HTMLSpanElement> {
  /** Número da fonte no texto. */
  index: number;
  title: string;
  url: string;
  /** Trecho da fonte que sustenta a frase. */
  excerpt?: string;
}

/** Marca de fonte dentro de uma resposta: abre o trecho e o link no próprio lugar. */
export function Citation({ index, title, url, excerpt, className, ...rest }: CitationProps) {
  const { messages } = useSonido();
  const [open, setOpen] = useState(false);
  const id = useId();
  // Só http(s): a URL costuma vir da resposta de um modelo.
  const href = /^https?:\/\//i.test(url) ? url : undefined;
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: só captura o Esc dos controles de dentro
    <span
      data-slot="citation"
      className={cx("sn-citation", className)}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      {...rest}
    >
      <button
        type="button"
        className="sn-citation__mark"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={`${messages.sourceNumber(index)}: ${title}`}
        onClick={() => setOpen(!open)}
      >
        {index}
      </button>
      {open && (
        <span id={id} className="sn-citation__card">
          <strong>{title}</strong>
          {excerpt && <span>{excerpt}</span>}
          {href && (
            <a className="sn-link" href={href} target="_blank" rel="noreferrer">
              {new URL(href).hostname}
            </a>
          )}
        </span>
      )}
    </span>
  );
}
