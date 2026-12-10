import { type HTMLAttributes, useId, useRef, useState } from "react";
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
  // `canParse` recusa endereço pela metade, que chega assim durante o streaming.
  const source = /^https?:\/\//i.test(url) && URL.canParse(url) ? new URL(url) : undefined;
  const mark = useRef<HTMLButtonElement>(null);
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: só captura o Esc dos controles de dentro
    <span
      data-slot="citation"
      className={cx("sn-citation", className)}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        // Fecha só a citação, não o diálogo em volta.
        e.stopPropagation();
        e.preventDefault();
        setOpen(false);
        mark.current?.focus();
      }}
      {...rest}
    >
      <button
        ref={mark}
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
          {source && (
            <a className="sn-link" href={source.href} target="_blank" rel="noreferrer">
              {source.hostname}
            </a>
          )}
        </span>
      )}
    </span>
  );
}
