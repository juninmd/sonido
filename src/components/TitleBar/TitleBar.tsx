import type { PointerEvent, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./TitleBar.css";

export type ResizeEdge = "North" | "South" | "East" | "West" | "NorthEast" | "NorthWest" | "SouthEast" | "SouthWest";

const EDGES: ResizeEdge[] = ["North", "South", "East", "West", "NorthEast", "NorthWest", "SouthEast", "SouthWest"];

export interface TitleBarProps {
  /** Nome do app ou da janela. */
  title: ReactNode;
  /** Marca decorativa antes do título. */
  icon?: ReactNode;
  /** Conteúdo no meio da barra, ex.: busca. Não arrasta a janela. */
  children?: ReactNode;
  /** A janela está maximizada: troca o ícone do botão e some com as bordas de redimensionar. */
  maximized?: boolean;
  onMinimize?: () => void;
  onToggleMaximize?: () => void;
  onClose?: () => void;
  /** Com esta função, as 8 bordas da janela viram alças de redimensionar (botão principal do mouse). */
  onResizeStart?: (edge: ResizeEdge, event: PointerEvent<HTMLDivElement>) => void;
  /** Atributos que marcam a área de arrastar para o shell nativo. Padrão: `data-tauri-drag-region`. */
  dragRegionProps?: Record<string, string>;
  className?: string;
}

const icons = {
  min: <path d="M5 12h14" />,
  max: <rect x="6" y="6" width="12" height="12" rx="1.5" />,
  restore: (
    <>
      <rect x="5" y="8" width="11" height="11" rx="1.5" />
      <path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5H17.5A1.5 1.5 0 0 1 19 6.5V13.5A1.5 1.5 0 0 1 17.5 15H16" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

function Glyph({ d }: { d: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      {d}
    </svg>
  );
}

/**
 * Barra de título para janela sem moldura nativa (Tauri, Electron): área de arrastar, minimizar,
 * maximizar/restaurar, fechar e bordas de redimensionar. Não depende do shell: tudo chega por callbacks (games-gallery).
 */
export function TitleBar({
  title,
  icon,
  children,
  maximized = false,
  onMinimize,
  onToggleMaximize,
  onClose,
  onResizeStart,
  dragRegionProps = { "data-tauri-drag-region": "" },
  className,
}: TitleBarProps) {
  const { messages } = useSonido();
  return (
    <>
      <header data-slot="title-bar" className={cx("sn-titlebar", className)} {...dragRegionProps}>
        <span className="sn-titlebar__title" {...dragRegionProps}>
          {icon && (
            <span className="sn-titlebar__icon" aria-hidden>
              {icon}
            </span>
          )}
          {title}
        </span>
        {children && <div className="sn-titlebar__middle">{children}</div>}
        <div className="sn-titlebar__controls">
          {onMinimize && (
            <button
              type="button"
              className="sn-titlebar__btn"
              aria-label={messages.windowMinimize}
              onClick={onMinimize}
            >
              <Glyph d={icons.min} />
            </button>
          )}
          {onToggleMaximize && (
            <button
              type="button"
              className="sn-titlebar__btn"
              aria-label={maximized ? messages.windowRestore : messages.windowMaximize}
              onClick={onToggleMaximize}
            >
              <Glyph d={maximized ? icons.restore : icons.max} />
            </button>
          )}
          {onClose && (
            <button
              type="button"
              className="sn-titlebar__btn sn-titlebar__btn--close"
              aria-label={messages.windowClose}
              onClick={onClose}
            >
              <Glyph d={icons.close} />
            </button>
          )}
        </div>
      </header>
      {onResizeStart &&
        !maximized &&
        EDGES.map((edge) => (
          <div
            key={edge}
            className={cx("sn-titlebar__edge", `sn-titlebar__edge--${edge.toLowerCase()}`)}
            aria-hidden
            onPointerDown={(e) => {
              if (e.button !== 0) return;
              e.preventDefault();
              onResizeStart(edge, e);
            }}
          />
        ))}
    </>
  );
}
