import {
  createContext,
  type FocusEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import { Toggle, type ToggleProps } from "../Toggle/Toggle";
import "../Toggle/Toggle.css";
import "./ToggleGroup.css";

interface ToggleGroupBase extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  variant?: "default" | "outline";
  size?: "sm" | "md" | "lg";
  /** Desabilita todos os itens. */
  disabled?: boolean;
}

export type ToggleGroupProps = ToggleGroupBase &
  (
    | {
        /** Uma opção ligada por vez; clicar na ligada a desliga. */
        type: "single";
        /** Valor do item ligado (controlado). */
        value?: string;
        defaultValue?: string;
        onValueChange?: (value: string) => void;
      }
    | {
        /** Várias opções ligadas ao mesmo tempo. */
        type: "multiple";
        value?: string[];
        defaultValue?: string[];
        onValueChange?: (value: string[]) => void;
      }
  );

interface GroupCtx {
  values: string[];
  toggle: (value: string) => void;
  disabled: boolean;
  variant: "default" | "outline";
  size: "sm" | "md" | "lg";
  /** Item que recebe Tab (roving tabindex). `null` quando nada é focável. */
  tabStop: string | null;
  setTabStop: (value: string | null) => void;
  navigate: (e: KeyboardEvent<HTMLButtonElement>, from: string) => void;
}
const Ctx = createContext<GroupCtx | null>(null);

const toArray = (v: string | string[] | undefined): string[] => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

/** Itens habilitados deste grupo (ignora grupos aninhados), na ordem do DOM. */
function enabledItems(root: HTMLElement | null): HTMLButtonElement[] {
  if (!root) return [];
  return Array.from(root.querySelectorAll<HTMLButtonElement>('[data-slot="toggle-group-item"]')).filter(
    (el) => !el.disabled && el.closest('[data-slot="toggle-group"]') === root,
  );
}

/**
 * Grupo de botões ligado/desligado: `single` (um por vez) ou `multiple`.
 * Teclado: setas movem o foco (esquerda e direita, cima e baixo; invertidas em `dir="rtl"`), com volta no fim;
 * Home e End vão ao primeiro e ao último. Itens desabilitados são pulados.
 * Só um item fica no Tab (o ligado, ou o primeiro habilitado).
 */
function ToggleGroupRoot({
  type,
  value,
  defaultValue,
  onValueChange,
  variant = "default",
  size = "md",
  disabled = false,
  className,
  children,
  ...rest
}: ToggleGroupProps) {
  const [inner, setInner] = useState<string[]>(() => toArray(defaultValue));
  const values = value !== undefined ? toArray(value) : inner;
  const ref = useRef<HTMLDivElement>(null);
  const [tabStop, setTabStop] = useState<string | null>(null);

  // Mantém um item no Tab: se o atual sumiu ou ficou desabilitado, cai no ligado ou no primeiro habilitado.
  useLayoutEffect(() => {
    const items = enabledItems(ref.current);
    if (items.some((el) => el.dataset.value === tabStop)) return;
    const pick = items.find((el) => el.getAttribute("aria-pressed") === "true") ?? items[0];
    setTabStop(pick?.dataset.value ?? null);
  });

  const toggle = (item: string) => {
    const on = values.includes(item);
    const next = type === "single" ? (on ? [] : [item]) : on ? values.filter((v) => v !== item) : [...values, item];
    if (value === undefined) setInner(next);
    const emit = onValueChange as ((v: string | string[]) => void) | undefined;
    emit?.(type === "single" ? (next[0] ?? "") : next);
  };

  const navigate = (e: KeyboardEvent<HTMLButtonElement>, from: string) => {
    const items = enabledItems(ref.current);
    const n = items.length;
    if (n === 0) return;
    const i = items.findIndex((el) => el.dataset.value === from);
    const rtl = ref.current?.closest("[dir]")?.getAttribute("dir") === "rtl";
    const forwardKey = rtl ? "ArrowLeft" : "ArrowRight";
    const backKey = rtl ? "ArrowRight" : "ArrowLeft";
    let to: number;
    if (e.key === forwardKey || e.key === "ArrowDown") to = (i + 1) % n;
    else if (e.key === backKey || e.key === "ArrowUp") to = i <= 0 ? n - 1 : i - 1;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = n - 1;
    else return;
    e.preventDefault();
    const target = items[to];
    if (!target) return;
    target.focus();
    setTabStop(target.dataset.value ?? null);
  };

  return (
    <div
      ref={ref}
      role="group"
      data-slot="toggle-group"
      data-type={type}
      className={cx("sn-toggle-group", className)}
      {...rest}
    >
      <Ctx.Provider value={{ values, toggle, disabled, variant, size, tabStop, setTabStop, navigate }}>
        {children}
      </Ctx.Provider>
    </div>
  );
}

export interface ToggleGroupItemProps
  extends Omit<ToggleProps, "pressed" | "defaultPressed" | "onPressedChange" | "variant" | "size"> {
  /** Identifica o item dentro do grupo. */
  value: string;
}

/** Item de `ToggleGroup`. Herda variante, tamanho e estado desabilitado do grupo. */
export function ToggleGroupItem({
  value,
  disabled,
  className,
  tabIndex,
  onFocus,
  onKeyDown,
  ...rest
}: ToggleGroupItemProps) {
  const g = useContext(Ctx);
  if (!g) throw new Error("ToggleGroup.Item precisa estar dentro de <ToggleGroup>");
  return (
    <Toggle
      data-slot="toggle-group-item"
      data-value={value}
      pressed={g.values.includes(value)}
      onPressedChange={() => g.toggle(value)}
      disabled={g.disabled || disabled}
      variant={g.variant}
      size={g.size}
      className={cx("sn-toggle-group__item", className)}
      tabIndex={tabIndex ?? (g.tabStop === value ? 0 : -1)}
      onFocus={(e: FocusEvent<HTMLButtonElement>) => {
        onFocus?.(e);
        g.setTabStop(value);
      }}
      onKeyDown={(e: KeyboardEvent<HTMLButtonElement>) => {
        onKeyDown?.(e);
        if (!e.defaultPrevented) g.navigate(e, value);
      }}
      {...rest}
    />
  );
}

/** Grupo de botões ligado/desligado. Partes: `ToggleGroup.Item` (também exportada como `ToggleGroupItem`). */
export const ToggleGroup = /* @__PURE__ */ Object.assign(ToggleGroupRoot, { Item: ToggleGroupItem });
