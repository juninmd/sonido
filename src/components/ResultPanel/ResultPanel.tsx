import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./ResultPanel.css";

export interface ResultPanelProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "children" | "className"> {
  title: string;
  description?: string;
  /** Resumo em selos (ex.: `<Badge>4 qualidades</Badge>`). */
  summary?: ReactNode;
  /** O resultado que muda com as escolhas: um `CopyField`, uma prévia... */
  children: ReactNode;
  /** Ação principal e secundárias, abaixo do resultado. */
  actions?: ReactNode;
  /** Nota pequena no rodapé. */
  footnote?: ReactNode;
  /** Texto do selo de atualização. Padrão: "Atualizado agora" no idioma do provider. */
  status?: string;
  /**
   * Valor que muda a cada atualização do resultado (ex.: o próprio texto). Quando muda, o ponto do selo
   * pulsa uma vez (só sem `prefers-reduced-motion`).
   */
  updateKey?: string | number;
  className?: string;
}

/** Painel de resultado ao vivo: o que a pessoa montou, o selo de "atualizado agora" e as ações. */
export function ResultPanel({
  title,
  description,
  summary,
  children,
  actions,
  footnote,
  status,
  updateKey,
  className,
  ...rest
}: ResultPanelProps) {
  const { messages } = useSonido();
  return (
    <section data-slot="result-panel" {...rest} className={cx("sn-result", className)} aria-label={title}>
      <h2 className="sn-result__title">{title}</h2>
      {description && <p className="sn-result__desc">{description}</p>}
      {summary && <div className="sn-result__summary">{summary}</div>}
      <div className="sn-result__body">
        <span className="sn-result__status" role="status">
          <i key={updateKey} aria-hidden />
          {status ?? messages.updatedNow}
        </span>
        {children}
      </div>
      {actions && <div className="sn-result__actions">{actions}</div>}
      {footnote && <p className="sn-result__foot">{footnote}</p>}
    </section>
  );
}
