import { type HTMLAttributes, useId, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./SourceStack.css";

export interface SourceLink {
  id: string;
  /** Nome da fonte (veículo, site, autor). */
  source: string;
  title: string;
  url: string;
  /** Texto curto à direita, ex.: "há 2 h". */
  meta?: string;
}

export interface SourceStackProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  /** Fonte do item principal. */
  source: string;
  /** Total de fontes distintas, incluindo `source`. */
  count: number;
  /** As outras fontes. */
  links: SourceLink[];
  /** Quantos nomes aparecem na linha antes do "+N". */
  preview?: number;
  /** Texto do botão: recebe o total. */
  formatCount?: (count: number) => string;
  /** Texto do botão no nome acessível. */
  label?: string;
  className?: string;
}

/**
 * "3 fontes · Folha · InfoMoney +1": a mesma história em outras fontes, a um clique de distância
 * em vez de repetida em cartões separados. Some com menos de duas fontes.
 */
export function SourceStack({
  source,
  count,
  links,
  preview = 3,
  formatCount: formatProp,
  label,
  className,
  ...rest
}: SourceStackProps) {
  const { messages } = useSonido();
  const formatCount = formatProp ?? messages.sourcesCount;
  const [open, setOpen] = useState(false);
  const listId = useId();
  if (count < 2 || links.length === 0) return null;
  const shown = links.slice(0, preview);
  const extra = count - 1 - shown.length;

  return (
    <div data-slot="source-stack" {...rest} className={cx("sn-srcstack", className)}>
      <div className="sn-srcstack__row">
        <button
          type="button"
          className="sn-srcstack__toggle"
          aria-expanded={open}
          aria-controls={listId}
          aria-label={label ?? formatCount(count)}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden>{formatCount(count)}</span>
          <span className="sn-srcstack__chev" aria-hidden data-open={open} />
        </button>
        <span>{source}</span>
        {shown.map((l) => (
          <span key={l.id} className="sn-srcstack__name">
            <span aria-hidden>·</span> {l.source}
          </span>
        ))}
        {extra > 0 && <span>+{extra}</span>}
      </div>
      {open && (
        <ul id={listId} className="sn-srcstack__list">
          {links.map((l) => (
            <li key={l.id}>
              <a href={l.url} target="_blank" rel="noopener noreferrer">
                <span className="sn-srcstack__src">{l.source}</span>
                <span className="sn-srcstack__title">{l.title}</span>
                {l.meta && <span className="sn-srcstack__meta">{l.meta}</span>}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
