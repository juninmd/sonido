import { type HTMLAttributes, useId } from "react";
import { cx } from "../../utils/cx";
import { useCopy } from "../../utils/useCopy";
import { useSonido } from "../SonidoProvider";
import "./CopyField.css";

export interface CopyFieldProps extends Omit<HTMLAttributes<HTMLElement>, "onCopy" | "className"> {
  /** Texto mostrado e copiado (link, código, chave). */
  value: string;
  /** Rótulo visível acima do campo. */
  label: string;
  /** Chamado só depois que a cópia termina de verdade. */
  onCopy?: (value: string) => void;
  /** Texto do botão de copiar. Padrão: "Copiar" no idioma do provider. */
  copyLabel?: string;
  className?: string;
}

/**
 * Campo só de leitura com botão de copiar: o valor quebra em várias linhas (links longos não
 * cortam), o botão confirma só quando a escrita termina e o resultado é anunciado em `role="status"`.
 */
export function CopyField({ value, label, onCopy, copyLabel, className, ...rest }: CopyFieldProps) {
  const id = useId();
  const { messages } = useSonido();
  const { state, copy } = useCopy(1800);
  const status = state === "copied" ? messages.copied : state === "failed" ? messages.copyFailed : "";
  return (
    <div data-slot="copy-field" {...rest} className={cx("sn-copyfield", className)} data-state={state}>
      <span id={`${id}-l`} className="sn-copyfield__label">
        {label}
      </span>
      <div className="sn-copyfield__box">
        <code className="sn-copyfield__value" id={`${id}-v`}>
          {value}
        </code>
        <button
          type="button"
          className="sn-copyfield__btn"
          aria-labelledby={`${id}-b ${id}-l`}
          onClick={() => copy(value, () => onCopy?.(value))}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
            {state === "copied" ? <path d="m5 12.5 4.5 4.5L19 7.5" /> : <path d="M9 9h10v11H9zM5 15V4h10v3" />}
          </svg>
          <span id={`${id}-b`} className="sn-visually-hidden">
            {state === "copied" ? messages.copied : (copyLabel ?? messages.copy)}
          </span>
        </button>
        <span className="sn-visually-hidden" role="status">
          {status}
        </span>
      </div>
    </div>
  );
}
