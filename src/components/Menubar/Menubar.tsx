import {
  type ButtonHTMLAttributes,
  createContext,
  type HTMLAttributes,
  type ReactNode,
  useContext,
  useId,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import {
  type Box,
  type FocusOnOpen,
  MenuCheckboxItem,
  type MenuCheckboxItemProps,
  MenuItem,
  type MenuItemProps,
  MenuLabel,
  MenuLayer,
  MenuProvider,
  MenuRadioGroup,
  type MenuRadioGroupProps,
  MenuRadioItem,
  type MenuRadioItemProps,
  type MenuScope,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  type MenuSubProps,
  MenuSubTrigger,
  makeSetOpen,
  type SubEntry,
  useDismissOnOutside,
  useMenuScope,
  useTriggerRef,
} from "../DropdownMenu/menu-core";
import "./Menubar.css";

interface BarValue {
  value: string | null;
  setValue: (value: string | null) => void;
  focusOpt: Box<FocusOnOpen>;
  layers: Set<HTMLElement>;
  rootRef: Box<HTMLDivElement | null>;
  /** Vai para o menu vizinho (dir) e, se `open`, abre-o com o foco no primeiro item. */
  nav: (from: string, dir: 1 | -1, open: boolean) => void;
}

const BarCtx = createContext<BarValue | null>(null);

function useBar(): BarValue {
  const bar = useContext(BarCtx);
  if (!bar) throw new Error("Peça do Menubar usada fora de <Menubar>.");
  return bar;
}

export interface MenubarProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Menu aberto (valor de `Menubar.Menu`), controlado. */
  value?: string | null;
  /** Menu aberto ao montar, não controlado. */
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  children: ReactNode;
}

/** Raiz da barra (`role="menubar"`). Setas esquerda/direita trocam de menu; hover troca enquanto um está aberto. */
function MenubarRoot({ value, defaultValue = null, onValueChange, className, children, ...rest }: MenubarProps) {
  const [inner, setInner] = useState<string | null>(defaultValue);
  const current = value !== undefined ? value : inner;
  const setValue = (next: string | null) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };
  const rootRef = useRef<HTMLDivElement>(null);
  const focusOpt = useRef<FocusOnOpen>("first");
  const [layers] = useState(() => new Set<HTMLElement>());
  useDismissOnOutside(current !== null, layers, () => setValue(null));

  const nav = (from: string, dir: 1 | -1, open: boolean) => {
    const els = [...(rootRef.current?.querySelectorAll<HTMLElement>("[data-menubar-trigger]") ?? [])];
    const i = els.findIndex((el) => el.dataset.value === from);
    const next = els[(i + dir + els.length) % els.length];
    if (!next) return;
    next.focus();
    if (open) {
      focusOpt.current = "first";
      setValue(next.dataset.value ?? null);
    }
  };

  return (
    <BarCtx.Provider value={{ value: current, setValue, focusOpt, layers, rootRef, nav }}>
      <div role="menubar" data-slot="menubar" {...rest} ref={rootRef} className={cx("sn-menubar", className)}>
        {children}
      </div>
    </BarCtx.Provider>
  );
}

export interface MenubarMenuProps {
  /** Identificador do menu dentro da barra. Gerado se omitido. */
  value?: string;
  children: ReactNode;
}

/** Um menu da barra: agrupa o gatilho e o painel. */
export function MenubarMenu({ value, children }: MenubarMenuProps) {
  const bar = useBar();
  const autoId = useId();
  const v = value ?? autoId;
  const isOpen = bar.value === v;
  const returnRef = useRef<HTMLElement | null>(null);
  const [subs] = useState(() => new Map<object, SubEntry>());
  const contentId = useId();
  const triggerId = useId();
  const setOpen = makeSetOpen((next) => bar.setValue(next ? v : null), returnRef, bar.focusOpt);
  const scope: MenuScope = {
    block: "sn-menubar",
    slot: "menubar",
    value: v,
    open: isOpen,
    setOpen,
    closeAll: (restore) => {
      bar.setValue(null);
      if (restore) returnRef.current?.focus();
    },
    returnRef,
    source: () => returnRef.current?.getBoundingClientRect() ?? null,
    layers: bar.layers,
    subs,
    focusOpt: bar.focusOpt,
    contentId,
    triggerId,
    nav: (dir, open) => bar.nav(v, dir, open),
  };
  return <MenuProvider value={scope}>{children}</MenuProvider>;
}

export type MenubarTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;

/** Título do menu na barra. Clique abre/fecha; com um menu aberto, o hover troca para este. */
function MenubarTrigger({ className, onClick, onKeyDown, onPointerEnter, ...rest }: MenubarTriggerProps) {
  const scope = useMenuScope();
  const bar = useBar();
  const ref = useTriggerRef(scope);
  return (
    <button
      type="button"
      role="menuitem"
      data-slot="menubar-trigger"
      data-menubar-trigger=""
      data-value={scope.value}
      id={scope.triggerId}
      aria-haspopup="menu"
      aria-expanded={scope.open}
      aria-controls={scope.open ? scope.contentId : undefined}
      {...rest}
      ref={ref}
      className={cx("sn-menubar__trigger", className)}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) scope.setOpen(!scope.open, { focus: "first" });
      }}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        if (bar.value !== null && bar.value !== scope.value) {
          bar.focusOpt.current = "none";
          e.currentTarget.focus();
          bar.setValue(scope.value ?? null);
        }
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          scope.setOpen(true, { focus: e.key === "ArrowDown" ? "first" : "last" });
        } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          scope.nav?.(e.key === "ArrowRight" ? 1 : -1, scope.open);
        }
      }}
    />
  );
}

export type MenubarContentProps = HTMLAttributes<HTMLDivElement>;

/** Painel do menu, abaixo do título, em portal. */
function MenubarContent({ className, ...rest }: MenubarContentProps) {
  const scope = useMenuScope();
  return (
    <MenuLayer
      scope={scope}
      mode="below-start"
      slotName="menubar-content"
      labelledBy={scope.triggerId}
      {...rest}
      className={cx("sn-menubar__content", className)}
    />
  );
}

export const MenubarItem = MenuItem;
export const MenubarCheckboxItem = MenuCheckboxItem;
export const MenubarRadioGroup = MenuRadioGroup;
export const MenubarRadioItem = MenuRadioItem;
export const MenubarSub = MenuSub;
export const MenubarSubTrigger = MenuSubTrigger;
export const MenubarSeparator = MenuSeparator;
export const MenubarLabel = MenuLabel;
export const MenubarShortcut = MenuShortcut;
export type MenubarItemProps = MenuItemProps;
export type MenubarCheckboxItemProps = MenuCheckboxItemProps;
export type MenubarRadioGroupProps = MenuRadioGroupProps;
export type MenubarRadioItemProps = MenuRadioItemProps;
export type MenubarSubProps = MenuSubProps;
export { MenubarContent, MenubarTrigger };

export type MenubarSubContentProps = HTMLAttributes<HTMLDivElement>;

/**
 * Painel do submenu. Seta direita não tem nível abaixo: é consumida aqui para não trocar
 * o menu da barra (a camada do menu pai veria o evento borbulhar).
 */
export function MenubarSubContent({ onKeyDown, ...rest }: MenubarSubContentProps) {
  return (
    <MenuSubContent
      {...rest}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.key === "ArrowRight") e.preventDefault();
      }}
    />
  );
}

/**
 * Barra de menus: `Menubar.Menu` com `Menubar.Trigger`, `Menubar.Content`, `Menubar.Item`,
 * `Menubar.Separator`, além de `CheckboxItem`, `RadioGroup`/`RadioItem` e `Sub`/`SubTrigger`/`SubContent`.
 * Setas entre menus, Esc devolve o foco ao título, Tab fecha. Submenu: ArrowRight abre, ArrowLeft fecha.
 */
export const Menubar = /* @__PURE__ */ Object.assign(MenubarRoot, {
  Menu: MenubarMenu,
  Trigger: MenubarTrigger,
  Content: MenubarContent,
  Item: MenuItem,
  CheckboxItem: MenuCheckboxItem,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  Sub: MenuSub,
  SubTrigger: MenuSubTrigger,
  SubContent: MenubarSubContent,
  Separator: MenuSeparator,
  Label: MenuLabel,
  Shortcut: MenuShortcut,
});
