import { useMemo, useState } from "react";
import { useSonido } from "../SonidoProvider";
import type { Column, DataTableSort } from "./DataTable";

export interface UseDataTableOptions<T> {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  /** Texto pesquisado pelo filtro global. Padrão: todas as colunas ordenáveis. */
  searchText?: (row: T) => string;
  pageSize?: number;
  initialSort?: DataTableSort | null;
}

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/**
 * Receita de tabela de dados: filtro de texto (sem acento), filtros por campo, ordenação, paginação,
 * seleção e colunas visíveis. Devolve o estado e as props prontas para `<DataTable {...table.tableProps} />`.
 */
export function useDataTable<T>({
  rows,
  columns,
  rowKey,
  searchText,
  pageSize: initialSize = 10,
  initialSort = null,
}: UseDataTableOptions<T>) {
  const { locale } = useSonido();
  const [query, setQueryState] = useState("");
  const [filters, setFilters] = useState<Record<string, (row: T) => boolean>>({});
  const [sort, setSortState] = useState<DataTableSort | null>(initialSort);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSizeState] = useState(initialSize);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [hidden, setHidden] = useState<Set<string>>(new Set());

  const text = useMemo(
    () =>
      searchText ??
      ((r: T) =>
        columns
          .filter((c) => c.sort)
          .map((c) => String(c.sort?.(r) ?? ""))
          .join(" ")),
    [searchText, columns],
  );

  const filtered = useMemo(() => {
    const q = fold(query.trim());
    const fs = Object.values(filters);
    return rows.filter((r) => (!q || fold(text(r)).includes(q)) && fs.every((f) => f(r)));
  }, [rows, query, filters, text]);

  const sorted = useMemo(() => {
    const col = sort && columns.find((c) => c.key === sort.key);
    if (!col?.sort || !sort) return filtered;
    const get = col.sort;
    const m = sort.dir === "ascending" ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const x = get(a);
      const y = get(b);
      if (typeof x === "string" && typeof y === "string") return x.localeCompare(y, locale, { numeric: true }) * m;
      return (x < y ? -1 : x > y ? 1 : 0) * m;
    });
  }, [filtered, columns, sort, locale]);

  const size = Number.isFinite(pageSize) && pageSize >= 1 ? Math.floor(pageSize) : 10;
  const pages = Math.max(1, Math.ceil(sorted.length / size));
  const current = Math.min(page, pages);
  const start = (current - 1) * size;
  const pageRows = sorted.slice(start, start + size);

  const setQuery = (q: string) => {
    setQueryState(q);
    setPage(1);
  };
  /** Liga (`fn`) ou desliga (`null`) um filtro nomeado. */
  const setFilter = (name: string, fn: ((row: T) => boolean) | null) => {
    setFilters((f) => {
      const n = { ...f };
      if (fn) n[name] = fn;
      else delete n[name];
      return n;
    });
    setPage(1);
  };
  const setPageSize = (n: number) => {
    setPageSizeState(n);
    setPage(1);
  };
  const toggleColumn = (key: string, visible?: boolean) =>
    setHidden((h) => {
      const n = new Set(h);
      if (visible ?? n.has(key)) n.delete(key);
      else n.add(key);
      return n;
    });
  const visibleColumns = columns.filter((c) => !hidden.has(c.key));

  return {
    query,
    setQuery,
    setFilter,
    sort,
    setSort: setSortState,
    page: current,
    pages,
    setPage,
    pageSize,
    setPageSize,
    total: sorted.length,
    from: sorted.length ? start + 1 : 0,
    to: start + pageRows.length,
    pageRows,
    selected,
    setSelected,
    selectedRows: rows.filter((r) => selected.has(rowKey(r))),
    hidden,
    toggleColumn,
    visibleColumns,
    /** Props prontas para o `<DataTable>`. */
    tableProps: {
      columns: visibleColumns,
      rows: pageRows,
      rowKey,
      sort,
      onSortChange: setSortState,
      selected,
      onSelectedChange: setSelected,
    },
  };
}
