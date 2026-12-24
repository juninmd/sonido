import { type HTMLAttributes, type MouseEvent, useEffect, useId, useRef } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./ErrorSummary.css";

export interface ErrorSummaryItem {
  /** id do controle inválido; o link leva até ele. */
  fieldId: string;
  /** Mensagem curta do erro. */
  message: string;
  /** Rótulo do campo, opcional, para diferenciar mensagens iguais. */
  label?: string;
}

export interface ErrorSummaryProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  /** Erros a listar, na ordem em que aparecem no formulário. */
  errors: ErrorSummaryItem[];
  /** Título do bloco; por padrão, a contagem vem do provider. */
  title?: string;
  /** Foca o resumo quando ele aparece com erros. Padrão `true`. */
  autoFocus?: boolean;
  /** Chamado depois de levar o foco ao campo escolhido. */
  onFieldFocus?: (item: ErrorSummaryItem) => void;
}

/**
 * Resumo de erros de formulário no topo da tela. Recebe o foco ao aparecer, lista os problemas
 * e leva cada link ao campo correspondente, seguindo o padrão de sumário de erros da WCAG.
 */
export function ErrorSummary({ errors, title, autoFocus = true, onFieldFocus, className, ...rest }: ErrorSummaryProps) {
  const { messages } = useSonido();
  const titleId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const hadErrors = useRef(false);
  const hasErrors = errors.length > 0;

  useEffect(() => {
    if (autoFocus && hasErrors && !hadErrors.current) rootRef.current?.focus();
    hadErrors.current = hasErrors;
  }, [autoFocus, hasErrors]);

  if (!hasErrors) return null;

  const seen = new Map<string, number>();
  const rows = errors.map((item) => {
    const base = `${item.fieldId}:${item.label ?? ""}:${item.message}`;
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    return { key: `${base}#${n}`, item };
  });

  const follow = (event: MouseEvent<HTMLAnchorElement>, item: ErrorSummaryItem) => {
    const target = document.getElementById(item.fieldId);
    if (!target) return;
    event.preventDefault();
    target.focus();
    if (document.activeElement !== target) target.scrollIntoView({ block: "center" });
    onFieldFocus?.(item);
  };

  return (
    <div
      ref={rootRef}
      data-slot="error-summary"
      role="alert"
      aria-labelledby={titleId}
      tabIndex={-1}
      className={cx("sn-error-summary", className)}
      {...rest}
    >
      <div className="sn-error-summary__head">
        <span className="sn-error-summary__icon" aria-hidden>
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M12 7v6" />
            <circle cx="12" cy="16.5" r="0.9" fill="currentColor" stroke="none" />
          </svg>
        </span>
        <h2 id={titleId} className="sn-error-summary__title">
          {title ?? messages.errorSummary.title(errors.length)}
        </h2>
      </div>
      <ul className="sn-error-summary__list">
        {rows.map(({ key, item }) => (
          <li key={key}>
            <a href={`#${item.fieldId}`} className="sn-error-summary__link" onClick={(event) => follow(event, item)}>
              <span className="sn-error-summary__text">
                <span className="sn-error-summary__label">{item.label ? `${item.label}:` : ""}</span>
                {item.label ? " " : ""}
                {item.message}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
