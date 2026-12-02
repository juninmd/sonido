import { type SelectHTMLAttributes, useId } from "react";
import { cx } from "../../utils/cx";
import "../TextField/TextField.css";
import "./Select.css";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "onChange"> {
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  /** Mensagem de erro: marca `aria-invalid` e substitui a dica. */
  error?: string;
  /** Versão compacta (32px) para uso em linha, como o status num card. */
  compact?: boolean;
  /** Esconde o rótulo visualmente; ele continua lido por leitores de tela. */
  hideLabel?: boolean;
}

/** `<select>` nativo estilizado: acessível e bom no celular. */
export function Select({
  label,
  options,
  value,
  onChange,
  hint,
  error,
  compact,
  hideLabel,
  className,
  id,
  ...rest
}: SelectProps) {
  const auto = useId();
  const sid = id ?? auto;
  const describedBy = [rest["aria-describedby"], error || hint ? `${sid}-msg` : null].filter(Boolean).join(" ");
  return (
    <div
      data-slot="select"
      className={cx("sn-field", compact && "sn-field--compact", error && "sn-field--error", className)}
    >
      <label htmlFor={sid} className={hideLabel ? "sn-visually-hidden" : "sn-field__label"}>
        {label}
      </label>
      <div className="sn-field__box sn-select">
        <select
          id={sid}
          className="sn-field__control sn-select__control"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          {...rest}
          aria-invalid={rest["aria-invalid"] ?? (error ? true : undefined)}
          aria-describedby={describedBy || undefined}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </option>
          ))}
        </select>
        <svg className="sn-select__chev" viewBox="0 0 24 24" width="18" height="18" aria-hidden>
          <path
            d="m6 9 6 6 6-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {(error || hint) && (
        <p id={`${sid}-msg`} className="sn-field__msg">
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
