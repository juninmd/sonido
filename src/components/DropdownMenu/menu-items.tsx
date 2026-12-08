import { createContext, type HTMLAttributes, type ReactNode, useContext } from "react";
import { cx } from "../../utils/cx";
import { useMenuScope } from "./menu-state";

export interface MenuItemProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect" | "role"> {
  /** Item desabilitado: não recebe foco nem seleção. */
  disabled?: boolean;
  /** Recua o texto para alinhar com itens que têm indicador. */
  inset?: boolean;
  /** `destructive` para ações de remoção. */
  variant?: "default" | "destructive";
  /** Disparado ao escolher o item (clique, Enter ou Espaço). Fecha o menu depois. */
  onSelect?: () => void;
}

interface ItemBaseProps extends MenuItemProps {
  partSlot: string;
  role?: "menuitem" | "menuitemcheckbox" | "menuitemradio";
  checked?: boolean;
  keepOpen?: boolean;
  indicator?: ReactNode;
}

function ItemBase({
  disabled,
  inset,
  variant = "default",
  onSelect,
  partSlot,
  role = "menuitem",
  checked,
  keepOpen,
  indicator,
  className,
  onClick,
  onKeyDown,
  onPointerMove,
  children,
  ...rest
}: ItemBaseProps) {
  const scope = useMenuScope();
  const b = scope.block;
  const select = () => {
    if (disabled) return;
    onSelect?.();
    if (!keepOpen) scope.closeAll(true);
  };
  const toggleAria = role === "menuitem" ? {} : { "aria-checked": checked === true };
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: o papel (menuitem*) vem de `role`, sempre definido acima
    <div
      data-slot={`${scope.slot}-${partSlot}`}
      {...rest}
      role={role}
      tabIndex={-1}
      aria-disabled={disabled || undefined}
      {...toggleAria}
      data-disabled={disabled ? "" : undefined}
      className={cx(
        `${b}__item`,
        (inset || indicator !== undefined) && `${b}__item--inset`,
        variant === "destructive" && `${b}__item--destructive`,
        className,
      )}
      onClick={(e) => {
        if (disabled) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
        if (!e.defaultPrevented) select();
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        }
      }}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (!disabled && document.activeElement !== e.currentTarget) e.currentTarget.focus();
      }}
    >
      {indicator !== undefined && <span className={`${b}__indicator`}>{indicator}</span>}
      {children}
    </div>
  );
}

/** Item de ação: `role="menuitem"`. */
export function MenuItem(props: MenuItemProps) {
  return <ItemBase {...props} partSlot="item" />;
}

export interface MenuCheckboxItemProps extends MenuItemProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

/** Item de marcar/desmarcar: `role="menuitemcheckbox"`. Mantém o menu aberto. */
export function MenuCheckboxItem({ checked = false, onCheckedChange, onSelect, ...rest }: MenuCheckboxItemProps) {
  return (
    <ItemBase
      {...rest}
      partSlot="checkbox-item"
      role="menuitemcheckbox"
      checked={checked}
      keepOpen
      indicator={<CheckMark on={checked} />}
      onSelect={() => {
        onCheckedChange?.(!checked);
        onSelect?.();
      }}
    />
  );
}

interface RadioCtxValue {
  value?: string;
  onValueChange?: (value: string) => void;
}
const RadioCtx = createContext<RadioCtxValue>({});

export interface MenuRadioGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Valor marcado. */
  value?: string;
  onValueChange?: (value: string) => void;
}

/** Grupo de itens de rádio: só um marcado por vez. */
export function MenuRadioGroup({ value, onValueChange, className, ...rest }: MenuRadioGroupProps) {
  const scope = useMenuScope();
  return (
    <RadioCtx.Provider value={{ value, onValueChange }}>
      <div
        role="group"
        data-slot={`${scope.slot}-radio-group`}
        {...rest}
        className={cx(`${scope.block}__group`, className)}
      />
    </RadioCtx.Provider>
  );
}

export interface MenuRadioItemProps extends MenuItemProps {
  value: string;
}

/** Item de rádio: `role="menuitemradio"`. Mantém o menu aberto. */
export function MenuRadioItem({ value, onSelect, ...rest }: MenuRadioItemProps) {
  const group = useContext(RadioCtx);
  const on = group.value === value;
  return (
    <ItemBase
      {...rest}
      partSlot="radio-item"
      role="menuitemradio"
      checked={on}
      keepOpen
      indicator={<DotMark on={on} />}
      onSelect={() => {
        group.onValueChange?.(value);
        onSelect?.();
      }}
    />
  );
}

export function MenuLabel({ inset, className, ...rest }: HTMLAttributes<HTMLDivElement> & { inset?: boolean }) {
  const scope = useMenuScope();
  return (
    <div
      role="presentation"
      data-slot={`${scope.slot}-label`}
      {...rest}
      className={cx(`${scope.block}__label`, inset && `${scope.block}__label--inset`, className)}
    />
  );
}

export function MenuSeparator({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const scope = useMenuScope();
  return (
    <div
      role="separator"
      data-slot={`${scope.slot}-separator`}
      {...rest}
      className={cx(`${scope.block}__separator`, className)}
    />
  );
}

export function MenuShortcut({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  const scope = useMenuScope();
  return <span data-slot={`${scope.slot}-shortcut`} {...rest} className={cx(`${scope.block}__shortcut`, className)} />;
}

export function CheckMark({ on }: { on: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      aria-hidden="true"
      focusable="false"
      style={{ opacity: on ? 1 : 0 }}
    >
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DotMark({ on }: { on: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      aria-hidden="true"
      focusable="false"
      style={{ opacity: on ? 1 : 0 }}
    >
      <circle cx="12" cy="12" r="4.5" fill="currentColor" />
    </svg>
  );
}
