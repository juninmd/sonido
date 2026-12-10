import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./SiteFooter.css";

export interface SiteFooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface SiteFooterProps extends HTMLAttributes<HTMLElement> {
  /** Nome ou logo. */
  brand: ReactNode;
  /** Uma frase sobre o produto. */
  description?: ReactNode;
  /** Colunas de links. */
  columns?: SiteFooterColumn[];
  /** Linha final: direitos, CNPJ, versão. */
  note?: ReactNode;
  /** Ações ao lado da marca: tema, idioma, assinar. */
  actions?: ReactNode;
  /** Nome grande de fundo no fim do rodapé. */
  wordmark?: string;
}

/** Rodapé de site com marca, colunas de links e linha legal. */
export function SiteFooter({
  brand,
  description,
  columns = [],
  note,
  actions,
  wordmark,
  className,
  children,
  ...rest
}: SiteFooterProps) {
  return (
    <footer data-slot="site-footer" className={cx("sn-footer", className)} {...rest}>
      <div className="sn-footer__top">
        <div className="sn-footer__brand">
          <div className="sn-footer__name">{brand}</div>
          {description && <p className="sn-footer__text">{description}</p>}
          {actions}
        </div>
        {columns.map((col) => (
          <nav key={col.title} className="sn-footer__col" aria-label={col.title}>
            <p className="sn-footer__title">{col.title}</p>
            <ul>
              {col.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      {children}
      {note && <p className="sn-footer__note">{note}</p>}
      {wordmark && (
        <svg className="sn-footer__wordmark" viewBox="0 0 100 16" aria-hidden="true">
          <text x="50" y="14" textAnchor="middle" textLength="100" lengthAdjust="spacingAndGlyphs">
            {wordmark}
          </text>
        </svg>
      )}
    </footer>
  );
}
