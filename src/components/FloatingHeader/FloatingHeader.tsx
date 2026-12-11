import { type HTMLAttributes, type KeyboardEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useActiveIndicator } from "../../utils/useActiveIndicator";
import { useSonido } from "../SonidoProvider";
import "./FloatingHeader.css";

export interface HeaderLink {
  label: string;
  href: string;
  /** Página atual (vira `aria-current="page"`). */
  current?: boolean;
}

export interface FloatingHeaderProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  /** Marca à esquerda (logo e nome). */
  brand: ReactNode;
  /** Link da marca. Padrão: "/". */
  brandHref?: string;
  links?: HeaderLink[];
  /** Ações à direita (ex.: botão "Instalar"). Somem no modo compacto; repita no `menuExtra` se precisar. */
  actions?: ReactNode;
  /** Conteúdo extra no fim do menu compacto. */
  menuExtra?: ReactNode;
  /** Gruda no topo ao rolar. */
  sticky?: boolean;
  /** Rótulo da navegação. Padrão: mensagem `mainNav`. */
  label?: string;
  className?: string;
}

/**
 * Cabeçalho em pílula de vidro que flutua sobre o conteúdo. Usa container query:
 * abaixo de 460px de largura do pai troca os links por um menu compacto.
 */
export function FloatingHeader({
  brand,
  brandHref = "/",
  links = [],
  actions,
  menuExtra,
  sticky,
  label,
  className,
  ...rest
}: FloatingHeaderProps) {
  const { messages } = useSonido();
  const [open, setOpen] = useState(false);
  const linksRef = useRef<HTMLUListElement>(null);
  useActiveIndicator(linksRef, links);
  const panelId = useId();
  const btn = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("a, button")?.focus();
    const away = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape" && open) {
      setOpen(false);
      btn.current?.focus();
    }
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: Esc fecha o menu compacto a partir de qualquer item dele.
    <div
      data-slot="floating-header"
      {...rest}
      ref={root}
      className={cx("sn-fheader", sticky && "sn-fheader--sticky", className)}
      onKeyDown={onKey}
    >
      <nav className="sn-fheader__bar" aria-label={label ?? messages.mainNav}>
        <a className="sn-fheader__brand" href={brandHref}>
          {brand}
        </a>
        {links.length > 0 && (
          <ul className="sn-fheader__links" ref={linksRef}>
            {links.map((l) => (
              <li key={l.href + l.label}>
                <a href={l.href} aria-current={l.current ? "page" : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        {actions && <div className="sn-fheader__actions">{actions}</div>}
        {(links.length > 0 || menuExtra) && (
          <button
            ref={btn}
            type="button"
            className="sn-fheader__menu"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path
                d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            {messages.menu}
          </button>
        )}
        <div ref={panel} id={panelId} className={cx("sn-fheader__panel", open && "sn-fheader__panel--open")}>
          {links.map((l) => (
            <a
              key={l.href + l.label}
              href={l.href}
              aria-current={l.current ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          {menuExtra}
        </div>
      </nav>
    </div>
  );
}
