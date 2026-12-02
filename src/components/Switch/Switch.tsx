import { type InputHTMLAttributes, useId, useState } from "react";
import { cx } from "../../utils/cx";
import "./Switch.css";

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  /** Controlado: passe `checked` e `onChange`. Sem `checked`, o estado fica interno. */
  checked?: boolean;
  /** Valor inicial no modo não controlado. */
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label: string;
  description?: string;
  /** Mensagem de erro: marca `aria-invalid` e entra em `aria-describedby`. */
  error?: string;
}

/** Interruptor liga/desliga sobre `<input type="checkbox" role="switch">`. */
export function Switch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  description,
  error,
  className,
  id,
  ...rest
}: SwitchProps) {
  const auto = useId();
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const inputId = id ?? auto;
  const labelId = `${inputId}-label`;
  const descId = `${inputId}-desc`;
  const errorId = `${inputId}-error`;
  const describedBy = [rest["aria-describedby"], description && descId, error && errorId].filter(Boolean).join(" ");
  return (
    <label data-slot="switch" htmlFor={inputId} className={cx("sn-switch", error && "sn-switch--error", className)}>
      <input
        id={inputId}
        type="checkbox"
        role="switch"
        aria-checked={on}
        className="sn-switch__input"
        checked={on}
        onChange={(e) => {
          if (checked === undefined) setInner(e.target.checked);
          onChange?.(e.target.checked);
        }}
        {...rest}
        aria-invalid={rest["aria-invalid"] ?? (error ? true : undefined)}
        aria-labelledby={rest["aria-labelledby"] ?? labelId}
        aria-describedby={describedBy || undefined}
      />
      <span className="sn-switch__track" aria-hidden>
        <span className="sn-switch__thumb" />
      </span>
      <span className="sn-switch__text">
        <span id={labelId} className="sn-switch__label">
          {label}
        </span>
        {description && (
          <span id={descId} className="sn-switch__desc">
            {description}
          </span>
        )}
        {error && (
          <span id={errorId} className="sn-switch__error">
            {error}
          </span>
        )}
      </span>
    </label>
  );
}
