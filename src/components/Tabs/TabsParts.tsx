import {
  type ButtonHTMLAttributes,
  createContext,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  useContext,
  useId,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import "./Tabs.css";

interface TabsCtx {
  id: string;
  value: string;
  select: (value: string) => void;
  variant: "underline" | "pill";
  manual: boolean;
}

const Ctx = createContext<TabsCtx | null>(null);

function useTabs(part: string): TabsCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error(`Tabs.${part} precisa estar dentro de <Tabs.Root>`);
  return c;
}

const slug = (v: string) => v.replace(/\s+/g, "-");

export interface TabsRootProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Controlado: aba ativa. Sem `value`, o estado fica interno. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: "underline" | "pill";
  /** `manual`: setas só movem o foco e Enter/Espaço ativam (WAI-ARIA). Padrão: `automatic`. */
  activation?: "automatic" | "manual";
}

/** Raiz do Tabs composável: `Tabs.Root > Tabs.List > Tabs.Trigger` e `Tabs.Content`. */
function TabsRoot({
  value,
  defaultValue = "",
  onValueChange,
  variant = "underline",
  activation = "automatic",
  className,
  ...rest
}: TabsRootProps) {
  const id = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const select = (v: string) => {
    if (value === undefined) setInner(v);
    onValueChange?.(v);
  };
  return (
    <Ctx.Provider value={{ id, value: current, select, variant, manual: activation === "manual" }}>
      <div data-slot="tabs-root" {...rest} className={cx("sn-tabs-root", className)} />
    </Ctx.Provider>
  );
}

export interface TabsListProps extends HTMLAttributes<HTMLDivElement> {
  /** Rótulo acessível do tablist. */
  label: string;
}

/** Lista de abas com foco itinerante (setas, Home, End; respeita `dir="rtl"`). */
function TabsList({ label, className, onKeyDown, ...rest }: TabsListProps) {
  const c = useTabs("List");
  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey) return;
    const tabs = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)')];
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0 || tabs.length === 0) return;
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const next = {
      ArrowRight: rtl ? i - 1 : i + 1,
      ArrowLeft: rtl ? i + 1 : i - 1,
      Home: 0,
      End: tabs.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const target = tabs[(next + tabs.length) % tabs.length];
    target.focus();
    if (!c.manual) target.click();
  };
  return (
    <div
      data-slot="tabs-list"
      {...rest}
      role="tablist"
      aria-label={label}
      className={cx("sn-tabs", `sn-tabs--${c.variant}`, className)}
      onKeyDown={keys}
    />
  );
}

export interface TabsTriggerProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value"> {
  value: string;
  badge?: ReactNode;
}

function TabsTrigger({ value, badge, children, className, onClick, ...rest }: TabsTriggerProps) {
  const c = useTabs("Trigger");
  const selected = c.value === value;
  return (
    <button
      data-slot="tabs-trigger"
      type="button"
      {...rest}
      role="tab"
      id={`${c.id}-tab-${slug(value)}`}
      aria-selected={selected}
      aria-controls={`${c.id}-panel-${slug(value)}`}
      tabIndex={selected ? 0 : -1}
      className={cx("sn-tab", className)}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) c.select(value);
      }}
    >
      {children}
      {badge != null && <span className="sn-tab__badge">{badge}</span>}
    </button>
  );
}

export interface TabsContentProps extends Omit<HTMLAttributes<HTMLDivElement>, "className"> {
  value: string;
  className?: string;
}

/** Painel da aba. Fica no DOM com `hidden` quando inativo. */
function TabsContent({ value, className, ...rest }: TabsContentProps) {
  const c = useTabs("Content");
  return (
    <div
      data-slot="tabs-content"
      {...rest}
      role="tabpanel"
      id={`${c.id}-panel-${slug(value)}`}
      aria-labelledby={`${c.id}-tab-${slug(value)}`}
      hidden={c.value !== value}
      className={cx("sn-tabpanel", className)}
    />
  );
}

export const TabsParts = { Root: TabsRoot, List: TabsList, Trigger: TabsTrigger, Content: TabsContent };
