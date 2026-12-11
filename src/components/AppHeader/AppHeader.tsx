import { type HTMLAttributes, type ReactNode, useRef } from "react";
import { cx } from "../../utils/cx";
import { useActiveIndicator } from "../../utils/useActiveIndicator";
import { Button } from "../Button";
import type { HeaderLink } from "../FloatingHeader/FloatingHeader";
import { useSonido } from "../SonidoProvider";
import "./AppHeader.css";

export interface AppHeaderProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  /** Marca (logo e nome). Sem `brandIcon`, o nome fica sempre à vista e trunca com reticências. */
  brand: ReactNode;
  /** Ícone da marca para o celular (abaixo de 560px de largura). O nome vira só leitura de tela. */
  brandIcon?: ReactNode;
  /** Link da marca. Padrão: "/". */
  brandHref?: string;
  /** Links principais. Abaixo de 560px somem: o acesso passa a ser o botão de menu (`onMenu`). */
  links?: HeaderLink[];
  /** Rótulo da navegação principal. Padrão: mensagem `mainNav`. */
  label?: string;
  /** Busca ou paleta de comandos (ex.: `Button` com lupa e texto curto). Encolhe com o espaço. */
  search?: ReactNode;
  /** Versão do celular da busca (ex.: botão só com ícone). Com ela, `search` some abaixo de 560px. */
  searchCompact?: ReactNode;
  /** Ações à direita (ex.: "Link", "Instalar"). */
  actions?: ReactNode;
  /** Mostra o botão de menu e o chama. Passe só se o app tem um menu para abrir. */
  onMenu?: () => void;
  /** Estado do menu, para `aria-expanded` do botão. */
  menuOpen?: boolean;
  className?: string;
}

/**
 * Barra superior responsiva de uma linha: marca, links, busca e ações. Usa container query, então
 * ela se adapta à largura do próprio contêiner e nunca quebra em duas linhas no celular.
 */
export function AppHeader({
  brand,
  brandIcon,
  brandHref = "/",
  links = [],
  label,
  search,
  searchCompact,
  actions,
  onMenu,
  menuOpen = false,
  className,
  ...rest
}: AppHeaderProps) {
  const { messages } = useSonido();
  const linksRef = useRef<HTMLUListElement>(null);
  useActiveIndicator(linksRef, links);
  const hasTail = search != null || actions != null || onMenu != null;
  return (
    <div
      data-slot="app-header"
      {...rest}
      className={cx(
        "sn-appheader",
        brandIcon != null && "sn-appheader--has-icon",
        searchCompact != null && "sn-appheader--has-compact",
        className,
      )}
    >
      <header className="sn-appheader__bar">
        <a className="sn-appheader__brand" href={brandHref} title={typeof brand === "string" ? brand : undefined}>
          {brandIcon != null && <span className="sn-appheader__icon">{brandIcon}</span>}
          <span className="sn-appheader__word">{brand}</span>
        </a>
        {links.length > 0 && (
          <nav className="sn-appheader__nav" aria-label={label ?? messages.mainNav}>
            <ul className="sn-appheader__links" ref={linksRef}>
              {links.map((l) => (
                <li key={l.href + l.label}>
                  <a href={l.href} aria-current={l.current ? "page" : undefined}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {hasTail && (
          <div className="sn-appheader__tail">
            {search != null && <div className="sn-appheader__search">{search}</div>}
            {searchCompact != null && <div className="sn-appheader__search-compact">{searchCompact}</div>}
            {actions != null && <div className="sn-appheader__actions">{actions}</div>}
            {onMenu && (
              <Button
                variant="ghost"
                size="icon"
                className="sn-appheader__menu"
                aria-label={messages.menu}
                aria-expanded={menuOpen}
                onClick={onMenu}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path
                    d={menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"}
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </Button>
            )}
          </div>
        )}
      </header>
    </div>
  );
}
