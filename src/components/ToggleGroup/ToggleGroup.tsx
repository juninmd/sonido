import { createContext, type HTMLAttributes, useContext, useState } from "react";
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
}
const Ctx = createContext<GroupCtx | null>(null);

const toArray = (v: string | string[] | undefined): string[] => (v === undefined ? [] : Array.isArray(v) ? v : [v]);

/** Grupo de botões ligado/desligado: `single` (um por vez) ou `multiple`. */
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

  const toggle = (item: string) => {
    const on = values.includes(item);
    const next = type === "single" ? (on ? [] : [item]) : on ? values.filter((v) => v !== item) : [...values, item];
    if (value === undefined) setInner(next);
    const emit = onValueChange as ((v: string | string[]) => void) | undefined;
    emit?.(type === "single" ? (next[0] ?? "") : next);
  };

  return (
    <div role="group" data-slot="toggle-group" data-type={type} className={cx("sn-toggle-group", className)} {...rest}>
      <Ctx.Provider value={{ values, toggle, disabled, variant, size }}>{children}</Ctx.Provider>
    </div>
  );
}

export interface ToggleGroupItemProps
  extends Omit<ToggleProps, "pressed" | "defaultPressed" | "onPressedChange" | "variant" | "size"> {
  /** Identifica o item dentro do grupo. */
  value: string;
}

/** Item de `ToggleGroup`. Herda variante, tamanho e estado desabilitado do grupo. */
export function ToggleGroupItem({ value, disabled, className, ...rest }: ToggleGroupItemProps) {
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
      {...rest}
    />
  );
}

/** Grupo de botões ligado/desligado. Partes: `ToggleGroup.Item` (também exportada como `ToggleGroupItem`). */
export const ToggleGroup = /* @__PURE__ */ Object.assign(ToggleGroupRoot, { Item: ToggleGroupItem });
