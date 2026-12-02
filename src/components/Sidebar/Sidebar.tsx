import {
  type AnchorHTMLAttributes,
  createContext,
  type HTMLAttributes,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import { Slot } from "../../utils/Slot";
import { useSonido } from "../SonidoProvider";
import "./Sidebar.css";

interface SidebarState {
  /** Recolhida (só ícones) no desktop. */
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  /** Gaveta aberta no celular. */
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
  /** Abaixo do `breakpoint`, a barra vira gaveta. */
  isMobile: boolean;
  /** Recolhe/expande no desktop e abre/fecha no celular. */
  toggle: () => void;
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const Ctx = createContext<SidebarState | null>(null);

/** Estado da Sidebar: `const { collapsed, toggle, isMobile } = useSidebar()`. */
export function useSidebar(): SidebarState {
  const c = useContext(Ctx);
  if (!c) throw new Error("useSidebar precisa de <SidebarProvider>");
  return c;
}

export interface SidebarProviderProps extends HTMLAttributes<HTMLDivElement> {
  /** Começa recolhida (não controlado). */
  defaultCollapsed?: boolean;
  /** Controlado. */
  collapsed?: boolean;
  onCollapsedChange?: (v: boolean) => void;
  /** Largura (px) abaixo da qual a barra vira gaveta. */
  breakpoint?: number;
  /** Atalho Ctrl/⌘ + tecla para recolher. `false` desliga. */
  shortcut?: string | false;
}

/** Layout com Sidebar: guarda o estado, registra Ctrl+B e põe a barra e o conteúdo lado a lado. */
export function SidebarProvider({
  defaultCollapsed = false,
  collapsed: controlled,
  onCollapsedChange,
  breakpoint = 860,
  shortcut = "b",
  className,
  children,
  ...rest
}: SidebarProviderProps) {
  const [inner, setInner] = useState(defaultCollapsed);
  const collapsed = controlled ?? inner;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Antes da pintura: no celular a barra já nasce gaveta, sem piscar aberta.
  useIsoLayoutEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const on = () => {
      setIsMobile(mq.matches);
      // Ao alargar a janela com a gaveta aberta, ela fecha (o véu não fica preso na tela).
      if (!mq.matches) setMobileOpen(false);
    };
    on();
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, [breakpoint]);

  const setCollapsed = useCallback(
    (v: boolean) => {
      if (controlled === undefined) setInner(v);
      onCollapsedChange?.(v);
    },
    [controlled, onCollapsedChange],
  );
  const toggle = useCallback(() => {
    if (isMobile) setMobileOpen((o) => !o);
    else setCollapsed(!collapsed);
  }, [isMobile, collapsed, setCollapsed]);

  useEffect(() => {
    if (!shortcut) return;
    const k = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === shortcut) {
        e.preventDefault();
        toggle();
      }
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [shortcut, toggle]);

  const value = useMemo(
    () => ({ collapsed, setCollapsed, mobileOpen, setMobileOpen, isMobile, toggle }),
    [collapsed, setCollapsed, mobileOpen, isMobile, toggle],
  );
  return (
    <Ctx.Provider value={value}>
      <div
        className={cx("sn-sidebar-layout", className)}
        data-collapsed={collapsed || undefined}
        data-mobile={isMobile || undefined}
        {...rest}
      >
        {children}
      </div>
    </Ctx.Provider>
  );
}

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  /** Rótulo acessível. Padrão: o texto "Barra lateral" do idioma. */
  label?: string;
}

function SidebarRoot({ label, className, children, ...rest }: SidebarProps) {
  const s = useSidebar();
  const { messages } = useSonido();
  const ref = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const drawerOpen = s.isMobile && s.mobileOpen;
  // Gaveta aberta: o foco entra nela; ao fechar, volta para quem abriu (o botão do menu).
  useEffect(() => {
    if (drawerOpen) {
      opener.current = document.activeElement as HTMLElement | null;
      ref.current?.querySelector<HTMLElement>("a[href], button, [tabindex]:not([tabindex='-1'])")?.focus();
    } else if (opener.current) {
      if (ref.current?.contains(document.activeElement) || document.activeElement === document.body)
        opener.current.focus();
      opener.current = null;
    }
  }, [drawerOpen]);
  return (
    <>
      <aside
        data-slot="sidebar"
        ref={ref}
        className={cx(
          "sn-sidebar",
          s.collapsed && !s.isMobile && "sn-sidebar--collapsed",
          s.isMobile && "sn-sidebar--mobile",
          s.isMobile && s.mobileOpen && "sn-sidebar--open",
          className,
        )}
        aria-label={label ?? messages.sidebar}
        {...rest}
      >
        {children}
      </aside>
      {s.isMobile && (
        // sonido-lint-ignore: o véu só fecha com clique; Esc e o botão já fecham pelo teclado
        <div
          className={cx("sn-sidebar__scrim", s.mobileOpen && "sn-sidebar__scrim--on")}
          aria-hidden
          onClick={() => s.setMobileOpen(false)}
        />
      )}
    </>
  );
}

const part =
  (cls: string) =>
  ({ className, ...rest }: HTMLAttributes<HTMLDivElement>) => <div className={cx(cls, className)} {...rest} />;

const SidebarHeader = part("sn-sidebar__header");
const SidebarFooter = part("sn-sidebar__footer");

function SidebarContent({ className, ...rest }: HTMLAttributes<HTMLElement>) {
  return <nav data-slot="sidebar-content" className={cx("sn-sidebar__content", className)} {...rest} />;
}

export interface SidebarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Título do grupo (some quando a barra está recolhida). */
  label?: ReactNode;
}
function SidebarGroup({ label, className, children, ...rest }: SidebarGroupProps) {
  return (
    <div data-slot="sidebar-group" className={cx("sn-sidebar__group", className)} {...rest}>
      {label && <div className="sn-sidebar__group-label">{label}</div>}
      {children}
    </div>
  );
}

export interface SidebarItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  icon?: ReactNode;
  /** Selo à direita (contador ou "novo"). */
  badge?: ReactNode;
  /** Página atual: marca `aria-current="page"`. */
  active?: boolean;
  /** Usa o seu próprio link (Next, React Router) como item. */
  asChild?: boolean;
  /** Texto do item; com a barra recolhida vira dica (`title`). */
  children?: ReactNode;
}
function SidebarItem({ icon, badge, active, asChild, children, className, title, ...rest }: SidebarItemProps) {
  const s = useSidebar();
  const label = typeof children === "string" ? children : undefined;
  const props = {
    className: cx("sn-sidebar__item", className),
    "aria-current": active ? ("page" as const) : undefined,
    title: title ?? (s.collapsed ? label : undefined),
    onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
      rest.onClick?.(e);
      if (s.isMobile) s.setMobileOpen(false);
    },
  };
  if (asChild) {
    return (
      <Slot
        data-slot="sidebar-item"
        {...(rest as HTMLAttributes<HTMLElement>)}
        {...(props as HTMLAttributes<HTMLElement>)}
      >
        {children}
      </Slot>
    );
  }
  return (
    <a data-slot="sidebar-item" {...rest} {...props}>
      {icon && <span className="sn-sidebar__icon">{icon}</span>}
      <span className="sn-sidebar__label">{children}</span>
      {badge != null && <span className="sn-sidebar__badge">{badge}</span>}
    </a>
  );
}

/** Botão que recolhe a barra no desktop e abre a gaveta no celular. */
function SidebarTrigger({
  className,
  children,
  ...rest
}: Omit<HTMLAttributes<HTMLButtonElement>, "onClick"> & { children?: ReactNode }) {
  const s = useSidebar();
  const { messages } = useSonido();
  return (
    <button
      data-slot="sidebar-trigger"
      type="button"
      className={cx("sn-sidebar__trigger", className)}
      aria-label={messages.toggleSidebar}
      aria-expanded={s.isMobile ? s.mobileOpen : !s.collapsed}
      onClick={s.toggle}
      {...rest}
    >
      {children ?? (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
          <rect x="3" y="4" width="18" height="16" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 4v16" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      )}
    </button>
  );
}

/** Área de conteúdo ao lado da barra. */
function SidebarInset({ className, ...rest }: HTMLAttributes<HTMLElement>) {
  return <main data-slot="sidebar-inset" className={cx("sn-sidebar-inset", className)} {...rest} />;
}

/**
 * Barra lateral de app em partes: `Sidebar.Header`, `Sidebar.Content`, `Sidebar.Group`, `Sidebar.Item`,
 * `Sidebar.Footer`, `Sidebar.Trigger` e `Sidebar.Inset`. Recolhe para só ícones (Ctrl+B) e vira gaveta no celular.
 * Use dentro de `<SidebarProvider>`.
 */
export const Sidebar = /* @__PURE__ */ Object.assign(SidebarRoot, {
  Header: SidebarHeader,
  Content: SidebarContent,
  Group: SidebarGroup,
  Item: SidebarItem,
  Footer: SidebarFooter,
  Trigger: SidebarTrigger,
  Inset: SidebarInset,
});
