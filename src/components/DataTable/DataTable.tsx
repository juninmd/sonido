import { type HTMLAttributes, type ReactNode, useMemo, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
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

export interface DataTableProps<T> {
  /** Legenda acessível da tabela. */
  label: string;
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  onRowClick?: (row: T) => void;
  /** Atributos por linha: classe, `aria-selected`, `aria-pressed`, `data-*`. */
  rowProps?: (row: T) => HTMLAttributes<HTMLTableRowElement>;
  /** Conteúdo quando não há linhas (uma célula ocupando todas as colunas). */
  empty?: ReactNode;
  className?: string;
  /** Ordenação controlada (para ordenar fora, por exemplo antes de paginar com `useDataTable`). */
  sort?: DataTableSort | null;
  onSortChange?: (sort: DataTableSort | null) => void;
  /** Liga a coluna de seleção com checkboxes. Passe as chaves selecionadas. */
  selected?: ReadonlySet<string>;
  onSelectedChange?: (keys: Set<string>) => void;
  /** Nome da linha para o leitor de tela no checkbox ("Selecionar Button"). Padrão: a chave. */
  rowName?: (row: T) => string;
}

export interface DataTableSort {
  key: string;
  dir: "ascending" | "descending";
}

type Dir = "ascending" | "descending";

/** Tabela com cabeçalho fixo e ordenação por coluna (`aria-sort`). */
export function DataTable<T>({
  label,
  columns,
  rows,
  rowKey,
  onRowClick,
  rowProps,
  empty,
  className,
  sort: sortProp,
  onSortChange,
  selected,
  onSelectedChange,
  rowName,
}: DataTableProps<T>) {
  const { messages } = useSonido();
  const [sortInner, setSortInner] = useState<{ key: string; dir: Dir } | null>(null);
  const controlled = sortProp !== undefined;
  const sort = controlled ? sortProp : sortInner;
  const selectable = selected != null && onSelectedChange != null;

  const sorted = useMemo(() => {
    const col = sort && columns.find((c) => c.key === sort.key);
    if (controlled || !col?.sort || !sort) return rows;
    const get = col.sort;
    const m = sort.dir === "ascending" ? 1 : -1;
    return [...rows].sort((a, b) => {
      const x = get(a);
      const y = get(b);
      return (x < y ? -1 : x > y ? 1 : 0) * m;
    });
  }, [rows, columns, sort, controlled]);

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
    <div className={cx("sn-table-wrap", className)}>
      <table className="sn-table">
        <caption className="sn-visually-hidden">{label}</caption>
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
        <tbody>
          {sorted.length === 0 && empty && (
            <tr>
              <td className="sn-table__empty" colSpan={columns.length + (selectable ? 1 : 0)}>
                {empty}
              </td>
            </tr>
          )}
          {sorted.map((r) => {
            const extra = rowProps?.(r);
            const k = rowKey(r);
            const on = selectable && selected.has(k);
            return (
              <tr
                key={k}
                aria-selected={selectable ? on : undefined}
                {...extra}
                className={cx(onRowClick && "sn-table__row--click", on && "sn-table__row--selected", extra?.className)}
                onClick={onRowClick ? () => onRowClick(r) : extra?.onClick}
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
