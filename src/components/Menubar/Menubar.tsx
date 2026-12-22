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
import { arrowKey } from "../../utils/direction";
import {
  type Box,
  type FocusOnOpen,
  MenuItem,
  MenuLabel,
  MenuLayer,
  MenuProvider,
  type MenuScope,
  MenuSeparator,
  MenuShortcut,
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
        // No toque, o clique que vem logo depois fecharia o menu que o "hover" acabou de abrir.
        if (e.pointerType === "touch") return;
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
          scope.nav?.(arrowKey(e.key, e.currentTarget) === "ArrowRight" ? 1 : -1, scope.open);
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

/** Item clicável de um menu da barra (`onSelect` e `danger`). */
export const MenubarItem = MenuItem;
/** Linha separadora horizontal entre grupos dentro da barra de menus. */
export const MenubarSeparator = MenuSeparator;
/** Rótulo não interativo para agrupar opções de um menu na barra. */
export const MenubarLabel = MenuLabel;
/** Atalho de teclado alinhado à extremidade final do item da barra de menus. */
export const MenubarShortcut = MenuShortcut;
export { MenubarContent, MenubarTrigger };

/**
 * Barra de menus: `Menubar.Menu` com `Menubar.Trigger`, `Menubar.Content`, `Menubar.Item`,
 * `Menubar.Separator`. Setas entre menus, Esc devolve o foco ao título, Tab fecha.
 */
export const Menubar = /* @__PURE__ */ Object.assign(MenubarRoot, {
  Menu: MenubarMenu,
  Trigger: MenubarTrigger,
  Content: MenubarContent,
  Item: MenuItem,
  Separator: MenuSeparator,
  Label: MenuLabel,
  Shortcut: MenuShortcut,
});
