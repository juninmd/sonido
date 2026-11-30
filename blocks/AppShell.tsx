import { Sidebar, SidebarProvider, useSidebar } from "@juninmd/sonido";
import { type MouseEvent, type ReactNode, useEffect, useState } from "react";
import "./blocks.css";

/** Um link da navegação do app. */
export interface AppShellLink {
  href: string;
  label: string;
  icon?: ReactNode;
  /** Selo à direita (contador ou "novo"). */
  badge?: ReactNode;
}

export interface AppShellProps {
  /** Nome ou logo do produto, no topo da barra lateral. */
  brand?: ReactNode;
  links: AppShellLink[];
  /** Caminho atual (ex.: `location.pathname`): marca o link ativo. */
  current: string;
  /** Navegação no cliente (seu roteador). Sem ela, os links recarregam a página. */
  onNavigate?: (href: string) => void;
  /** Título da barra do topo no celular e no tablet. Padrão: o rótulo do link ativo. */
  title?: ReactNode;
  /** Ações à direita da barra do topo (ex.: avatar, busca). */
  actions?: ReactNode;
  /** Rodapé da barra lateral (ex.: conta do usuário). */
  footer?: ReactNode;
  /** Largura (px) abaixo da qual a barra vira gaveta. Padrão: 860 (celular e tablet em pé). */
  drawerBelow?: number;
  /** Largura (px) abaixo da qual a barra fica só com ícones. Padrão: 1200 (tablet deitado). */
  compactBelow?: number;
  children: ReactNode;
}

const isActive = (href: string, current: string) =>
  href === "/" ? current === "/" : current === href || current.startsWith(`${href}/`);

/** Cola para o roteador: clique comum navega no cliente; Ctrl, ⌘, Shift e botão do meio abrem como link. */
function linkClick(href: string, onNavigate?: (href: string) => void) {
  return (e: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(href);
  };
}

function TopBar({ title, actions }: { title: ReactNode; actions?: ReactNode }) {
  const { isMobile } = useSidebar();
  return (
    <header className="sn-blk-shell-top">
      <Sidebar.Trigger />
      {isMobile && <p className="sn-blk-shell-title">{title}</p>}
      {actions && <div className="sn-blk-shell-actions">{actions}</div>}
    </header>
  );
}

/**
 * Casca de app: barra lateral com os links, barra do topo e área de conteúdo.
 * Desktop: barra aberta. Tablet deitado: só ícones. Celular e tablet em pé: gaveta pelo botão do topo.
 * Acompanha o redimensionamento da janela sem recarregar.
 */
export function AppShell({
  brand = "Meu app",
  links,
  current,
  onNavigate,
  title,
  actions,
  footer,
  drawerBelow = 860,
  compactBelow = 1200,
  children,
}: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);

  // Tablet deitado começa com a barra só de ícones; volta a abrir quando a janela alarga.
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia(`(max-width: ${compactBelow - 1}px)`);
    const on = () => setCollapsed(mq.matches);
    on();
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, [compactBelow]);

  const active = links.find((l) => isActive(l.href, current));

  return (
    <div className="sn-blk sn-blk-shell">
      <a className="sn-blk-skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <SidebarProvider breakpoint={drawerBelow} collapsed={collapsed} onCollapsedChange={setCollapsed}>
        <Sidebar label="Navegação principal">
          <Sidebar.Header>
            <a
              className="sn-blk-shell-brand"
              href="/"
              aria-label={typeof brand === "string" ? brand : undefined}
              onClick={linkClick("/", onNavigate)}
            >
              {/* Recolhida, a barra mostra só a inicial do nome. */}
              {typeof brand === "string" && (
                <span className="sn-blk-shell-initial" aria-hidden="true">
                  {brand.trim().charAt(0)}
                </span>
              )}
              <span className="sn-blk-shell-name">{brand}</span>
            </a>
          </Sidebar.Header>
          <Sidebar.Content>
            <Sidebar.Group>
              {links.map((l) => (
                <Sidebar.Item
                  key={l.href}
                  href={l.href}
                  icon={l.icon}
                  badge={l.badge}
                  active={l === active}
                  onClick={linkClick(l.href, onNavigate)}
                >
                  {l.label}
                </Sidebar.Item>
              ))}
            </Sidebar.Group>
          </Sidebar.Content>
          {footer && <Sidebar.Footer>{footer}</Sidebar.Footer>}
        </Sidebar>
        <div className="sn-sidebar-inset sn-blk-shell-main">
          <TopBar title={title ?? active?.label} actions={actions} />
          <main id="conteudo" tabIndex={-1} className="sn-blk-shell-content">
            {children}
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}
