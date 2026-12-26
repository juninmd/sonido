import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./Pagination.css";
import { useSonido } from "../SonidoProvider";

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "className"> {
  page: number;
  pages: number;
  onChange: (page: number) => void;
  /** Páginas vizinhas visíveis de cada lado. */
  siblings?: number;
  label?: string;
  className?: string;
}

/** Lista de páginas com reticências: 1 … 4 5 [6] 7 8 … 20. */
export function pageRange(page: number, pages: number, siblings = 1): Array<number | "…"> {
  if (pages < 1) return [];
  const out: Array<number | "…"> = [1];
  const start = Math.max(2, page - siblings);
  const end = Math.min(pages - 1, page + siblings);
  // Reticências só valem quando escondem duas páginas ou mais; uma só aparece no lugar.
  if (start === 3) out.push(2);
  else if (start > 3) out.push("…");
  for (let i = start; i <= end; i++) out.push(i);
  if (end === pages - 2) out.push(pages - 1);
  else if (end < pages - 2) out.push("…");
  if (pages > 1) out.push(pages);
  return out;
}

/** Paginação acessível com anterior/próxima e página atual em `aria-current`. */
export function Pagination({
  page,
  pages,
  onChange,
  siblings = 1,
  label: labelProp,
  className,
  ...rest
}: PaginationProps) {
  const { messages: msg } = useSonido();
  const label = labelProp ?? msg.pagination;
  // Sem resultados ou com uma página só, o controle não tem o que navegar.
  if (pages <= 1) return null;
  return (
    <nav data-slot="pagination" {...rest} aria-label={label} className={cx("sn-pagination", className)}>
      <button
        type="button"
        className="sn-pagination__btn"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        aria-label={msg.previousPage}
      >
        ‹
      </button>
      {pageRange(page, pages, siblings).map((p, i) =>
        p === "…" ? (
          // biome-ignore lint/suspicious/noArrayIndexKey: reticências sem identidade
          <span key={`e${i}`} className="sn-pagination__gap" aria-hidden>
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            className="sn-pagination__btn"
            aria-current={p === page ? "page" : undefined}
            aria-label={msg.page(p)}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        ),
      )}
      <button
        type="button"
        className="sn-pagination__btn"
        disabled={page >= pages}
        onClick={() => onChange(page + 1)}
        aria-label={msg.nextPage}
      >
        ›
      </button>
    </nav>
  );
}
