import { type CSSProperties, type HTMLAttributes, useId, useMemo, useState } from "react";
import { cx } from "../../utils/cx";
import { foldText } from "../CommandPalette";
import { SearchField } from "../SearchField";
import { useSonido } from "../SonidoProvider";
import "./FacetList.css";

export interface Facet {
  id: string;
  label: string;
  /** Quantos itens a faceta seleciona. */
  count: number;
  /** Miniatura para reconhecer a faceta (ex.: capa do item mais usado). */
  thumb?: string;
  /** Cor da amostra quando não há miniatura. */
  color?: string;
}

export interface FacetListProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "onChange" | "className"> {
  /** Nome do grupo; rotula a lista e a busca. */
  title: string;
  facets: readonly Facet[];
  /** Id selecionado, ou `null` para nenhum. */
  value: string | null;
  /** Clicar na faceta selecionada limpa a seleção (`null`). */
  onChange: (id: string | null) => void;
  /** A partir de quantas facetas aparece a busca. */
  searchMin?: number;
  /** Altura máxima da lista antes de rolar, em px. */
  maxHeight?: number;
  className?: string;
}

/** Filtro de escolha única com miniatura e contagem por linha; ganha busca (sem acento) quando a lista é longa (games-gallery). */
export function FacetList({
  title,
  facets,
  value,
  onChange,
  searchMin = 8,
  maxHeight = 240,
  className,
  ...rest
}: FacetListProps) {
  const { messages } = useSonido();
  const [query, setQuery] = useState("");
  const headingId = useId();
  const shown = useMemo(() => {
    const q = foldText(query.trim());
    return q ? facets.filter((f) => foldText(f.label).includes(q)) : facets;
  }, [facets, query]);
  if (!facets.length) return null;

  return (
    <section data-slot="facet-list" {...rest} className={cx("sn-facets", className)} aria-labelledby={headingId}>
      <h3 id={headingId} className="sn-facets__title">
        {title}
      </h3>
      {facets.length > searchMin && (
        <SearchField
          label={messages.facetSearch(title)}
          placeholder={messages.facetSearch(title)}
          value={query}
          onChange={setQuery}
        />
      )}
      <ul className="sn-facets__rows" style={{ "--sn-facets-max": `${maxHeight}px` } as CSSProperties}>
        {shown.map((f) => {
          const on = f.id === value;
          return (
            <li key={f.id}>
              <button
                type="button"
                className="sn-facets__row"
                aria-pressed={on}
                onClick={() => onChange(on ? null : f.id)}
              >
                {f.thumb ? (
                  <img className="sn-facets__thumb" src={f.thumb} alt="" loading="lazy" decoding="async" />
                ) : (
                  <span
                    className="sn-facets__thumb"
                    style={f.color ? { background: f.color } : undefined}
                    aria-hidden
                  />
                )}
                <span className="sn-facets__label">{f.label}</span>
                <span className="sn-facets__count">{f.count}</span>
              </button>
            </li>
          );
        })}
        {!shown.length && <li className="sn-facets__empty">{messages.noResults}</li>}
      </ul>
    </section>
  );
}
