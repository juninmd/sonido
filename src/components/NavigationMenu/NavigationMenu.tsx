import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  createContext,
  type HTMLAttributes,
  type ReactNode,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { cx } from "../../utils/cx";
import { type Box, useDismissOnOutside } from "../DropdownMenu/menu-core";
import "./NavigationMenu.css";

interface NavValue {
  value: string | null;
  setValue: (value: string | null) => void;
  rootRef: Box<HTMLElement | null>;
  layers: Set<HTMLElement>;
  /** Foco vai para o primeiro link ao abrir pelo teclado. */
  pending: Box<boolean>;
  /** Elemento do `NavigationMenu.Viewport`, quando existe: o painel aberto é renderizado nele. */
  viewport: HTMLElement | null;
  setViewport: (el: HTMLElement | null) => void;
}

const NavCtx = createContext<NavValue | null>(null);

function useNav(): NavValue {
  const nav = useContext(NavCtx);
  if (!nav) throw new Error("Peça do NavigationMenu usada fora de <NavigationMenu>.");
  return nav;
}

interface NavItemValue {
  value?: string;
  open: boolean;
  contentId: string;
  triggerId: string;
  liRef: Box<HTMLLIElement | null>;
}
const NavItemCtx = createContext<NavItemValue | null>(null);

function useNavItem(): NavItemValue {
  const item = useContext(NavItemCtx);
  if (!item) throw new Error("NavigationMenu.Trigger e Content precisam estar dentro de NavigationMenu.Item.");
  return item;
}

export interface NavigationMenuProps extends Omit<HTMLAttributes<HTMLElement>, "defaultValue"> {
  /** Item aberto (valor de `NavigationMenu.Item`), controlado. */
  value?: string | null;
  /** Item aberto ao montar, não controlado. */
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  children: ReactNode;
}

/** Navegação com painéis: clique abre, hover troca entre itens abertos, Esc fecha, setas entre gatilhos. */
function NavigationMenuRoot({
  value,
  defaultValue = null,
  onValueChange,
  className,
  children,
  ...rest
}: NavigationMenuProps) {
  const [inner, setInner] = useState<string | null>(defaultValue);
  const current = value !== undefined ? value : inner;
  const setValue = (next: string | null) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };
  const rootRef = useRef<HTMLElement | null>(null);
  const pending = useRef(false);
  const [layers] = useState(() => new Set<HTMLElement>());
  const [viewport, setViewport] = useState<HTMLElement | null>(null);
  useDismissOnOutside(current !== null, layers, () => setValue(null));
  return (
    <NavCtx.Provider value={{ value: current, setValue, rootRef, layers, pending, viewport, setViewport }}>
      <nav data-slot="navigation-menu" {...rest} ref={rootRef} className={cx("sn-navigation-menu", className)}>
        {children}
      </nav>
    </NavCtx.Provider>
  );
}

export type NavigationMenuListProps = HTMLAttributes<HTMLUListElement>;

/** Lista de itens da navegação. */
function NavigationMenuList({ className, ...rest }: NavigationMenuListProps) {
  return <ul data-slot="navigation-menu-list" {...rest} className={cx("sn-navigation-menu__list", className)} />;
}

export interface NavigationMenuItemProps extends HTMLAttributes<HTMLLIElement> {
  /** Identificador do item; necessário para ele ter um painel (`Content`). */
  value?: string;
}

/** Item da lista: agrupa um gatilho e o seu painel. */
function NavigationMenuItem({ value, className, children, ...rest }: NavigationMenuItemProps) {
  const nav = useNav();
  const contentId = useId();
  const triggerId = useId();
  const liRef = useRef<HTMLLIElement | null>(null);
  const open = value !== undefined && nav.value === value;
  useEffect(() => {
    const el = liRef.current;
    if (!el) return;
    nav.layers.add(el);
    return () => {
      nav.layers.delete(el);
    };
  }, [nav.layers]);
  return (
    <NavItemCtx.Provider value={{ value, open, contentId, triggerId, liRef }}>
      <li data-slot="navigation-menu-item" {...rest} ref={liRef} className={cx("sn-navigation-menu__item", className)}>
        {children}
      </li>
    </NavItemCtx.Provider>
  );
}

export type NavigationMenuTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;

/** Botão do item que abre o painel. Hover troca quando outro painel já está aberto. */
function NavigationMenuTrigger({
  className,
  children,
  onClick,
  onKeyDown,
  onPointerEnter,
  ...rest
}: NavigationMenuTriggerProps) {
  const nav = useNav();
  const item = useNavItem();
  return (
    <button
      type="button"
      data-slot="navigation-menu-trigger"
      data-navigation-trigger=""
      id={item.triggerId}
      aria-expanded={item.open}
      aria-controls={item.open ? item.contentId : undefined}
      {...rest}
      className={cx("sn-navigation-menu__trigger", className)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || item.value === undefined) return;
        nav.setValue(item.open ? null : item.value);
      }}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        if (item.value !== undefined && nav.value !== null && nav.value !== item.value) nav.setValue(item.value);
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (e.key === "ArrowDown" && item.value !== undefined) {
          e.preventDefault();
          if (item.open) {
            document.getElementById(item.contentId)?.querySelector<HTMLElement>("a[href],button")?.focus();
          } else {
            nav.pending.current = true;
            nav.setValue(item.value);
          }
        } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const els = [...(nav.rootRef.current?.querySelectorAll<HTMLElement>("[data-navigation-trigger]") ?? [])];
          const i = els.indexOf(e.currentTarget);
          els[(i + (e.key === "ArrowRight" ? 1 : -1) + els.length) % els.length]?.focus();
        }
      }}
    >
      {children}
      <svg
        className={cx("sn-navigation-menu__chevron", item.open && "sn-navigation-menu__chevron--open")}
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M6 9l6 6 6-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

export type NavigationMenuContentProps = HTMLAttributes<HTMLDivElement>;

/**
 * Painel do item aberto. Sem `NavigationMenu.Viewport`, fica ao lado do gatilho;
 * com ele, é renderizado dentro do viewport compartilhado. Esc fecha e devolve o foco ao gatilho; sair do item fecha.
 */
function NavigationMenuContent(props: NavigationMenuContentProps) {
  const nav = useNav();
  const item = useNavItem();
  if (!item.open) return null;
  const panel = <NavigationMenuPanel {...props} />;
  return nav.viewport ? createPortal(panel, nav.viewport) : panel;
}

function NavigationMenuPanel({ className, onKeyDown, onBlur, ...rest }: NavigationMenuContentProps) {
  const nav = useNav();
  const item = useNavItem();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!nav.pending.current) return;
    nav.pending.current = false;
    ref.current?.querySelector<HTMLElement>("a[href],button")?.focus();
  }, [nav.pending]);
  return (
    <div
      ref={ref}
      data-slot="navigation-menu-content"
      role="region"
      id={item.contentId}
      aria-labelledby={item.triggerId}
      {...rest}
      className={cx("sn-navigation-menu__content", className)}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          nav.setValue(null);
          document.getElementById(item.triggerId)?.focus();
        }
      }}
      onBlur={(e) => {
        onBlur?.(e);
        const next = e.relatedTarget as Node | null;
        if (item.liRef.current?.contains(next) || nav.viewport?.contains(next)) return;
        nav.setValue(null);
      }}
    />
  );
}

export type NavigationMenuViewportProps = HTMLAttributes<HTMLDivElement>;

/**
 * Painel único compartilhado pelos itens: o `Content` do item aberto aparece aqui, sob a barra.
 * Opcional; sem ele, cada `Content` fica ao lado do seu gatilho. Fica oculto enquanto nenhum item está aberto.
 */
function NavigationMenuViewport({ className, ...rest }: NavigationMenuViewportProps) {
  const nav = useNav();
  const { viewport, layers } = nav;
  useEffect(() => {
    if (!viewport) return;
    layers.add(viewport);
    return () => {
      layers.delete(viewport);
    };
  }, [viewport, layers]);
  return (
    <div
      ref={nav.setViewport}
      data-slot="navigation-menu-viewport"
      {...rest}
      className={cx("sn-navigation-menu__viewport", className)}
    />
  );
}

export type NavigationMenuIndicatorProps = HTMLAttributes<HTMLDivElement>;

/** Barra sob o gatilho do item aberto; acompanha a troca de item. Aparece só com um item aberto. */
function NavigationMenuIndicator({ className, style, ...rest }: NavigationMenuIndicatorProps) {
  const nav = useNav();
  const [box, setBox] = useState<{ start: number; size: number } | null>(null);
  const active = nav.value;
  useLayoutEffect(() => {
    const measure = () => {
      const root = nav.rootRef.current;
      const trigger =
        active === null ? null : root?.querySelector<HTMLElement>('[data-navigation-trigger][aria-expanded="true"]');
      if (!root || !trigger) {
        setBox(null);
        return;
      }
      const r = trigger.getBoundingClientRect();
      const base = root.getBoundingClientRect();
      const rtl = getComputedStyle(root).direction === "rtl";
      setBox({ start: rtl ? base.right - r.right : r.left - base.left, size: r.width });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active, nav.rootRef]);
  if (!box) return null;
  return (
    <div
      data-slot="navigation-menu-indicator"
      aria-hidden="true"
      {...rest}
      className={cx("sn-navigation-menu__indicator", className)}
      style={{ ...style, insetInlineStart: box.start, inlineSize: box.size }}
    />
  );
}

export interface NavigationMenuLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Página atual: marca `aria-current="page"`. */
  active?: boolean;
}

/** Link dentro de um painel ou direto na lista (sem painel). */
function NavigationMenuLink({ active, className, ...rest }: NavigationMenuLinkProps) {
  return (
    <a
      data-slot="navigation-menu-link"
      aria-current={active ? "page" : undefined}
      data-active={active ? "" : undefined}
      {...rest}
      className={cx("sn-navigation-menu__link", className)}
    />
  );
}

export {
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
};

/**
 * Navegação com painéis: `NavigationMenu.List`, `Item`, `Trigger`, `Content` e `Link`.
 * `NavigationMenu.Viewport` (opcional) mostra o painel aberto num lugar só; `NavigationMenu.Indicator` marca o item aberto.
 */
export const NavigationMenu = /* @__PURE__ */ Object.assign(NavigationMenuRoot, {
  List: NavigationMenuList,
  Item: NavigationMenuItem,
  Trigger: NavigationMenuTrigger,
  Content: NavigationMenuContent,
  Link: NavigationMenuLink,
  Viewport: NavigationMenuViewport,
  Indicator: NavigationMenuIndicator,
});
