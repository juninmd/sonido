import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./ArtifactCard.css";

export interface ArtifactCardProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "title" | "onClick" | "type" | "children"> {
  /** Título do artefato. */
  title: ReactNode;
  /** Tipo do artefato, ex.: `html`, `svg`, `markdown`, `mermaid`, `react`, `code`, `json` ou `chart`. */
  kind: string;
  /** Rótulo legível do tipo; sem ele, mostra `kind`. */
  kindLabel?: string;
  /** Versão atual, exibida como `v<versão>`. */
  version?: number | string;
  /** Linha curta abaixo do título. */
  subtitle?: ReactNode;
  /** Marca o artefato aberto na conversa ou na lista. */
  active?: boolean;
  /** Abre o artefato. */
  onOpen?: () => void;
  /** Ícone à esquerda; padrão: documento de artefato. */
  icon?: ReactNode;
  className?: string;
}

function ArtifactGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8M8 17h5" />
    </svg>
  );
}

/** Cartão compacto para um artefato em uma conversa ou lista; abre com clique, Enter ou Espaço. */
export function ArtifactCard({
  title,
  kind,
  kindLabel,
  version,
  subtitle,
  active = false,
  onOpen,
  icon,
  className,
  ...rest
}: ArtifactCardProps) {
  const titleText = typeof title === "string" ? title : undefined;
  const subtitleText = typeof subtitle === "string" ? subtitle : undefined;
  const showVersion = version !== undefined && version !== "";

  return (
    <button
      data-slot="artifact-card"
      type="button"
      {...rest}
      className={cx("sn-artifact-card", active && "sn-artifact-card--active", className)}
      aria-pressed={active}
      aria-current={active ? "true" : undefined}
      onClick={onOpen}
    >
      <span className="sn-artifact-card__icon" aria-hidden>
        {icon ?? <ArtifactGlyph />}
      </span>
      <span className="sn-artifact-card__body">
        <span className="sn-artifact-card__title" title={titleText}>
          {title}
        </span>
        {subtitle && (
          <span className="sn-artifact-card__subtitle" title={subtitleText}>
            {subtitle}
          </span>
        )}
        <span className="sn-artifact-card__meta">
          <span className="sn-artifact-card__kind">{kindLabel ?? kind}</span>
          {showVersion && <span className="sn-artifact-card__version">v{version}</span>}
        </span>
      </span>
      <span className="sn-artifact-card__arrow" aria-hidden>
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </span>
    </button>
  );
}
