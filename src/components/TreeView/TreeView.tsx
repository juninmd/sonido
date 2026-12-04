import { type HTMLAttributes, type KeyboardEvent, type ReactNode, useMemo, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import "./TreeView.css";

export interface TreeViewItem {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Texto à direita (contagem, tamanho). */
  meta?: ReactNode;
  children?: TreeViewItem[];
}

export interface TreeViewProps extends Omit<HTMLAttributes<HTMLElement>, "onSelect" | "className"> {
  label: string;
  items: TreeViewItem[];
  selected?: string | null;
  onSelect?: (id: string, item: TreeViewItem) => void;
  /** Ids abertos no início (não controlado). */
  defaultExpanded?: string[];
  className?: string;
}

interface Flat {
  item: TreeViewItem;
  level: number;
  parent: string | null;
  posinset: number;
  setsize: number;
}

/** Árvore (padrão tree ARIA): setas navegam e abrem/fecham, Home/End, digitar pula para o item. */
export function TreeView({
  label,
  items,
  selected = null,
  onSelect,
  defaultExpanded = [],
  className,
  ...rest
}: TreeViewProps) {
  const [open, setOpen] = useState(() => new Set(defaultExpanded));
  const [focus, setFocus] = useState<string | null>(selected ?? items[0]?.id ?? null);
  const root = useRef<HTMLDivElement>(null);

  const visible = useMemo(() => {
    const out: Flat[] = [];
    const walk = (list: TreeViewItem[], level: number, parent: string | null) =>
      list.forEach((item, i) => {
        out.push({ item, level, parent, posinset: i + 1, setsize: list.length });
        if (item.children?.length && open.has(item.id)) walk(item.children, level + 1, item.id);
      });
    walk(items, 1, null);
    return out;
  }, [items, open]);
  // Ponto de entrada no Tab: o item focado se ainda estiver visível, senão o primeiro visível.
  const tabStop = visible.some((f) => f.item.id === focus) ? focus : (visible[0]?.item.id ?? null);

  const goTo = (id: string | undefined | null) => {
    if (!id) return;
    setFocus(id);
    root.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)?.focus();
  };
  const toggle = (id: string, to?: boolean) =>
    setOpen((s) => {
      const n = new Set(s);
      if (to ?? !n.has(id)) n.add(id);
      else n.delete(id);
      return n;
    });

  const onKey = (e: KeyboardEvent, f: Flat, idx: number) => {
    const hasKids = !!f.item.children?.length;
    const isOpen = open.has(f.item.id);
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const fwd = rtl ? "ArrowLeft" : "ArrowRight";
    const back = rtl ? "ArrowRight" : "ArrowLeft";
    if (e.key === "ArrowDown") goTo(visible[idx + 1]?.item.id);
    else if (e.key === "ArrowUp") goTo(visible[idx - 1]?.item.id);
    else if (e.key === "Home") goTo(visible[0]?.item.id);
    else if (e.key === "End") goTo(visible[visible.length - 1]?.item.id);
    else if (e.key === fwd) {
      if (hasKids && !isOpen) toggle(f.item.id, true);
      else if (hasKids) goTo(visible[idx + 1]?.item.id);
    } else if (e.key === back) {
      if (hasKids && isOpen) toggle(f.item.id, false);
      else goTo(f.parent);
    } else if (e.key === "Enter" || e.key === " ") {
      onSelect?.(f.item.id, f.item);
      if (hasKids && e.key === "Enter") toggle(f.item.id);
    } else if (e.key.length === 1 && /\S/.test(e.key)) {
      const ch = e.key.toLowerCase();
      const after = [...visible.slice(idx + 1), ...visible.slice(0, idx)];
      goTo(after.find((v) => v.item.label.toLowerCase().startsWith(ch))?.item.id);
    } else return;
    e.preventDefault();
  };

  return (
    <div data-slot="tree-view" {...rest} ref={root} role="tree" aria-label={label} className={cx("sn-tree", className)}>
      {visible.map((f, idx) => {
        const hasKids = !!f.item.children?.length;
        const isOpen = open.has(f.item.id);
        return (
          <div
            key={f.item.id}
            data-id={f.item.id}
            role="treeitem"
            aria-level={f.level}
            aria-posinset={f.posinset}
            aria-setsize={f.setsize}
            aria-expanded={hasKids ? isOpen : undefined}
            aria-selected={selected === f.item.id}
            tabIndex={tabStop === f.item.id ? 0 : -1}
            className={cx("sn-tree__item", selected === f.item.id && "is-selected")}
            style={{ paddingInlineStart: `calc(var(--sn-space-2) + ${f.level - 1} * var(--sn-tree-indent, 20px))` }}
            onKeyDown={(e) => onKey(e, f, idx)}
            onFocus={() => setFocus(f.item.id)}
            onClick={() => {
              setFocus(f.item.id);
              onSelect?.(f.item.id, f.item);
              if (hasKids) toggle(f.item.id);
            }}
          >
            <span className={cx("sn-tree__chev", isOpen && "is-open", !hasKids && "is-leaf")} aria-hidden>
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden>
                <path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </span>
            {f.item.icon && (
              <span className="sn-tree__icon" aria-hidden>
                {f.item.icon}
              </span>
            )}
            <span className="sn-tree__label">{f.item.label}</span>
            {f.item.meta && <span className="sn-tree__meta">{f.item.meta}</span>}
          </div>
        );
      })}
    </div>
  );
}
