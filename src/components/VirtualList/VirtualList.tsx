import { type ReactNode, useState } from "react";
import { cx } from "../../utils/cx";
import { DataState } from "../DataState/DataState";
import "./VirtualList.css";

export interface VirtualListProps<T> {
  items: T[];
  /** Altura fixa de cada linha, em px. */
  itemHeight: number;
  /** Altura da janela visível, em px. */
  height: number;
  renderItem: (item: T, index: number) => ReactNode;
  /** Nome acessível da lista (a região rolável recebe foco). */
  label: string;
  /** Linhas extras renderizadas acima e abaixo da janela. */
  overscan?: number;
  getKey?: (item: T, index: number) => string | number;
  /** Carregando: mostra o esqueleto no lugar do conteúdo. */
  loading?: boolean;
  /** Erro ao carregar: `true` ou o texto do erro. */
  error?: boolean | ReactNode;
  /** Mostra "Tentar de novo" no estado de erro. */
  onRetry?: () => void;
  /** Título do estado vazio (sem dados). */
  emptyTitle?: string;
  className?: string;
}

/**
 * Lista virtualizada: renderiza só as linhas visíveis. 100 mil itens rolam como 20.
 * Leitores de tela recebem `aria-setsize`/`aria-posinset` do total.
 */
export function VirtualList<T>({
  items,
  itemHeight,
  height,
  renderItem,
  label,
  overscan = 4,
  getKey = (_, i) => i,
  loading,
  error,
  onRetry,
  emptyTitle,
  className,
}: VirtualListProps<T>) {
  const [top, setTop] = useState(0);
  const first = Math.max(0, Math.floor(top / itemHeight) - overscan);
  const last = Math.min(items.length, Math.ceil((top + height) / itemHeight) + overscan);
  const rows = [];
  for (let i = first; i < last; i++) {
    rows.push(
      <div
        key={getKey(items[i], i)}
        role="listitem"
        aria-setsize={items.length}
        aria-posinset={i + 1}
        className="sn-vlist__row"
        style={{ top: i * itemHeight, height: itemHeight }}
      >
        {renderItem(items[i], i)}
      </div>,
    );
  }
  return (
    <DataState
      data-slot="virtual-list"
      loading={loading}
      error={error}
      onRetry={onRetry}
      empty={items.length === 0}
      emptyTitle={emptyTitle}
      className={className}
      minHeight={`${height}px`}
    >
      <div
        className={cx("sn-vlist", className)}
        style={{ height }}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: região rolável precisa de foco para rolar no teclado (axe)
        tabIndex={0}
        role="region"
        aria-label={label}
        onScroll={(e) => setTop(e.currentTarget.scrollTop)}
      >
        <div role="list" className="sn-vlist__inner" style={{ height: items.length * itemHeight }}>
          {rows}
        </div>
      </div>
    </DataState>
  );
}
