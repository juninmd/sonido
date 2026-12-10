import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./ActionBar.css";

export interface ActionBarProps extends HTMLAttributes<HTMLElement> {
  /** Quantos itens estão selecionados. Com `0`, a barra não aparece. */
  count: number;
  /** Botões das ações em lote. */
  children: ReactNode;
  onClear: () => void;
}

/** Barra flutuante de ações em lote, presa ao pé da área enquanto há seleção. */
export function ActionBar({ count, children, onClear, className, ...rest }: ActionBarProps) {
  const { messages } = useSonido();
  return (
    <>
      {/* Sempre no DOM, para o leitor de tela anunciar a primeira seleção. */}
      <span className="sn-visually-hidden" role="status">
        {count > 0 ? messages.selectedCount(count) : ""}
      </span>
      {count > 0 && (
        <section
          data-slot="action-bar"
          className={cx("sn-actionbar", className)}
          aria-label={messages.selectedCount(count)}
          {...rest}
        >
          <span className="sn-actionbar__count" aria-hidden="true">
            {messages.selectedCount(count)}
          </span>
          <div className="sn-actionbar__actions">{children}</div>
          <button type="button" className="sn-actionbar__clear" aria-label={messages.clear} onClick={onClear}>
            ×
          </button>
        </section>
      )}
    </>
  );
}
