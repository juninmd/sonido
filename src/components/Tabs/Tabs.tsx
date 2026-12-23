import { type HTMLAttributes, type KeyboardEvent, type ReactNode, useRef } from "react";
import { cx } from "../../utils/cx";
import { arrowKey } from "../../utils/direction";
import "./Tabs.css";
import { TabsParts } from "./TabsParts";

export interface TabItem<K extends string> {
  key: K;
  label: string;
  icon?: ReactNode;
  badge?: ReactNode;
}

export interface TabsProps<K extends string> extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "className"> {
  items: TabItem<K>[];
  value: K;
  onChange: (value: K) => void;
  /** Rótulo acessível do tablist. */
  label: string;
  /** `underline` = abas clássicas; `pill` = controle segmentado (games-gallery). */
  variant?: "underline" | "pill";
  /** Prefixo dos ids, para ligar a `aria-controls` dos painéis. */
  idPrefix?: string;
  /** Há painéis com id `${idPrefix}-panel-${key}`: liga `aria-controls`. */
  hasPanels?: boolean;
  /** Ocupa a linha toda e divide o espaço igual entre as abas (controle segmentado de largura cheia). */
  fullWidth?: boolean;
  className?: string;
}

const STEP: Record<string, (i: number, n: number) => number> = {
  ArrowRight: (i, n) => (i + 1) % n,
  ArrowLeft: (i, n) => (i - 1 + n) % n,
  Home: () => 0,
  End: (_, n) => n - 1,
};

/** Tablist WAI-ARIA com foco itinerante (setas, Home, End). */
function TabsItems<K extends string>({
  items,
  value,
  onChange,
  label,
  variant = "underline",
  idPrefix = "sn-tab",
  hasPanels = false,
  fullWidth = false,
  className,
  ...rest
}: TabsProps<K>) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = Math.max(
    0,
    items.findIndex((t) => t.key === value),
  );

  const key = (e: KeyboardEvent) => {
    const step = STEP[arrowKey(e.key, e.currentTarget)];
    if (!step || items.length === 0 || e.altKey || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    const next = step(current, items.length);
    onChange(items[next].key);
    refs.current[next]?.focus();
  };

  return (
    <div
      data-slot="tabs"
      {...rest}
      role="tablist"
      aria-label={label}
      className={cx("sn-tabs", `sn-tabs--${variant}`, fullWidth && "sn-tabs--full", className)}
      onKeyDown={key}
    >
      {items.map((t, i) => {
        const selected = i === current;
        return (
          <button
            key={t.key}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`${idPrefix}-${t.key}`}
            aria-selected={selected}
            aria-controls={hasPanels ? `${idPrefix}-panel-${t.key}` : undefined}
            tabIndex={selected ? 0 : -1}
            className="sn-tab"
            onClick={() => onChange(t.key)}
          >
            {t.icon}
            <span>{t.label}</span>
            {t.badge != null && <span className="sn-tab__badge">{t.badge}</span>}
          </button>
        );
      })}
    </div>
  );
}

/**
 * `<Tabs items value onChange label />` (API por itens) ou composável:
 * `<Tabs.Root><Tabs.List label><Tabs.Trigger value/></Tabs.List><Tabs.Content value/></Tabs.Root>`.
 */
export const Tabs = /* @__PURE__ */ Object.assign(TabsItems, TabsParts);
export type { TabsContentProps, TabsListProps, TabsRootProps, TabsTriggerProps } from "./TabsParts";
