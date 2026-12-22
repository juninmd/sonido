import { type CSSProperties, type HTMLAttributes, type MouseEvent, type ReactNode, useMemo, useState } from "react";
import { cx } from "../../utils/cx";
import { DataState } from "../DataState/DataState";
import { useSonido } from "../SonidoProvider";
import { compareCells } from "./compare";
import "./DataTable.css";

export interface Column<T> {
  key: string;
  /** Cabeçalho. Texto ou qualquer nó. */
  label: ReactNode;
  align?: "start" | "end" | "center";
  render: (row: T) => ReactNode;
  /** Valor para ordenação. Ausente = coluna não ordenável. */
  sort?: (row: T) => string | number;
}

export interface DataTableProps<T> extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  /** Legenda acessível da tabela. */
  label: string;
  columns: Column<T>[];
  /** Chaves de colunas que não aparecem (use com `ColumnToggle`). */
  hiddenColumns?: ReadonlySet<string>;
  rows: T[];
  rowKey: (row: T) => string;
  onRowClick?: (row: T) => void;
  /** Atributos por linha: classe, `aria-selected`, `aria-pressed`, `data-*`. */
  rowProps?: (row: T) => HTMLAttributes<HTMLTableRowElement>;
  /** Conteúdo quando não há linhas (uma célula ocupando todas as colunas). */
  empty?: ReactNode;
  /** Carregando: o cabeçalho fica e o corpo vira linhas de esqueleto. */
  loading?: boolean;
  /** Quantas linhas de esqueleto mostrar ao carregar. Padrão 5. */
  loadingRows?: number;
  /** Erro ao carregar: `true` ou o texto do erro, dentro da tabela. */
  error?: boolean | ReactNode;
  /** Mostra "Tentar de novo" no estado de erro. */
  onRetry?: () => void;
  className?: string;
  /** Ordenação controlada (para ordenar fora, por exemplo antes de paginar com `useDataTable`). */
  sort?: DataTableSort | null;
  onSortChange?: (sort: DataTableSort | null) => void;
  /** Liga a coluna de seleção com checkboxes. Passe as chaves selecionadas. */
  selected?: ReadonlySet<string>;
  onSelectedChange?: (keys: Set<string>) => void;
  /** Nome da linha para o leitor de tela no checkbox ("Selecionar Button"). Padrão: a chave. */
  rowName?: (row: T) => string;
  /** Cabeçalho fixo: a região rola por dentro com o cabeçalho preso no topo (o `th` já era sticky; faltava limitar a região). */
  stickyHeader?: boolean;
  /** Altura da região rolável com `stickyHeader` (qualquer comprimento CSS). Padrão: `min(70vh, 560px)`. */
  maxHeight?: string;
}

export interface DataTableSort {
  key: string;
  dir: "ascending" | "descending";
}

/** O clique foi num controle da célula (ou num menu dela, em portal), que tem a própria ação? */
const fromControl = (e: MouseEvent<HTMLElement>) => {
  const target = e.target as Element;
  const control = target.closest("a, button, input, select, textarea, label, summary, [role=button]");
  return !e.currentTarget.contains(target) || (control !== null && e.currentTarget.contains(control));
};

type Dir = "ascending" | "descending";

/** Tabela com ordenação por coluna (`aria-sort`) e cabeçalho fixo opcional (`stickyHeader`). */
export function DataTable<T>({
  label,
  columns: allColumns,
  hiddenColumns,
  rows,
  rowKey,
  onRowClick,
  rowProps,
  empty,
  loading,
  loadingRows = 5,
  error,
  onRetry,
  className,
  sort: sortProp,
  onSortChange,
  selected,
  onSelectedChange,
  rowName,
  stickyHeader,
  maxHeight,
  style: styleProp,
  ...rest
}: DataTableProps<T>) {
  const { locale, messages } = useSonido();
  const [sortInner, setSortInner] = useState<{ key: string; dir: Dir } | null>(null);
  const controlled = sortProp !== undefined;
  const sort = controlled ? sortProp : sortInner;
  const selectable = selected != null && onSelectedChange != null;
  const columns = hiddenColumns ? allColumns.filter((c) => !hiddenColumns.has(c.key)) : allColumns;

  const sorted = useMemo(() => {
    const col = sort && allColumns.find((c) => c.key === sort.key);
    if (controlled || !col?.sort || !sort) return rows;
    const get = col.sort;
    const m = sort.dir === "ascending" ? 1 : -1;
    return [...rows].sort((a, b) => compareCells(get(a), get(b), locale) * m);
  }, [rows, allColumns, sort, controlled, locale]);

  const cycle = (key: string) => {
    const next: DataTableSort | null =
      sort?.key !== key ? { key, dir: "ascending" } : sort.dir === "ascending" ? { key, dir: "descending" } : null;
    if (!controlled) setSortInner(next);
    onSortChange?.(next);
  };
  const keys = sorted.map(rowKey);
  const allOn = selectable && keys.length > 0 && keys.every((k) => selected.has(k));
  const someOn = selectable && keys.some((k) => selected.has(k));
  const toggleAll = () => {
    if (!selectable) return;
    const next = new Set(selected);
    for (const k of keys) {
      if (allOn) next.delete(k);
      else next.add(k);
    }
    onSelectedChange(next);
  };
  const toggleOne = (k: string) => {
    if (!selectable) return;
    const next = new Set(selected);
    if (next.has(k)) next.delete(k);
    else next.add(k);
    onSelectedChange(next);
  };

  return (
    <div
      data-slot="data-table"
      {...rest}
      style={stickyHeader && maxHeight ? ({ ...styleProp, "--sn-table-max-h": maxHeight } as CSSProperties) : styleProp}
      className={cx("sn-table-wrap", stickyHeader && "sn-table-wrap--sticky", className)}
      role="region"
      aria-label={label}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: região rolável precisa de foco para rolar com o teclado (WCAG 2.1.1)
      tabIndex={0}
    >
      <table className="sn-table">
        <caption className="sn-visually-hidden">
          {label}
          {loading && `, ${messages.loading}`}
        </caption>
        <thead>
          <tr>
            {selectable && (
              <th scope="col" className="sn-table__select">
                <input
                  type="checkbox"
                  className="sn-table__check"
                  aria-label={messages.selectAll}
                  checked={allOn}
                  ref={(el) => {
                    if (el) el.indeterminate = !allOn && someOn;
                  }}
                  onChange={toggleAll}
                />
              </th>
            )}
            {columns.map((c) => {
              const active = sort?.key === c.key;
              return (
                <th
                  key={c.key}
                  scope="col"
                  className={cx(`sn-table__cell--${c.align ?? "start"}`)}
                  aria-sort={active ? sort?.dir : c.sort ? "none" : undefined}
                >
                  {c.sort ? (
                    <button type="button" className="sn-table__sort" onClick={() => cycle(c.key)}>
                      {c.label}
                      <span className="sn-table__arrow" data-dir={active ? sort?.dir : undefined} aria-hidden />
                    </button>
                  ) : (
                    c.label
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody aria-busy={loading || undefined}>
          {loading &&
            Array.from({ length: loadingRows }, (_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: linhas de esqueleto estáticas
              <tr key={i} className="sn-table__skeleton" aria-hidden>
                {selectable && <td className="sn-table__select" />}
                {columns.map((c) => (
                  <td key={c.key} className={`sn-table__cell--${c.align ?? "start"}`}>
                    <span className="sn-table__bone sn-shimmer" />
                  </td>
                ))}
              </tr>
            ))}
          {!loading && error && (
            <tr>
              <td className="sn-table__empty" colSpan={columns.length + (selectable ? 1 : 0)}>
                <DataState error={error} onRetry={onRetry} />
              </td>
            </tr>
          )}
          {!loading && !error && sorted.length === 0 && empty && (
            <tr>
              <td className="sn-table__empty" colSpan={columns.length + (selectable ? 1 : 0)}>
                {empty}
              </td>
            </tr>
          )}
          {(loading || error ? [] : sorted).map((r) => {
            const extra = rowProps?.(r);
            const k = rowKey(r);
            const on = selectable && selected.has(k);
            const clickable = Boolean(onRowClick);
            return (
              <tr
                key={k}
                aria-selected={selectable ? on : undefined}
                {...extra}
                className={cx(
                  (clickable || extra?.onClick) && "sn-table__row--click",
                  on && "sn-table__row--selected",
                  extra?.className,
                )}
                tabIndex={extra?.tabIndex ?? (clickable ? 0 : undefined)}
                onClick={(e) => {
                  extra?.onClick?.(e);
                  if (!fromControl(e)) onRowClick?.(r);
                }}
                onKeyDown={(e) => {
                  extra?.onKeyDown?.(e);
                  if (!clickable || e.defaultPrevented || e.target !== e.currentTarget) return;
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onRowClick?.(r);
                  }
                }}
              >
                {selectable && (
                  <td className="sn-table__select">
                    <input
                      type="checkbox"
                      className="sn-table__check"
                      aria-label={messages.selectRow(rowName?.(r) ?? k)}
                      checked={on}
                      onClick={(e) => e.stopPropagation()}
                      onChange={() => toggleOne(k)}
                    />
                  </td>
                )}
                {columns.map((c) => (
                  <td key={c.key} className={`sn-table__cell--${c.align ?? "start"}`}>
                    {c.render(r)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
