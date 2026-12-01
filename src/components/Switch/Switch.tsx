import { type InputHTMLAttributes, useId } from "react";
import { cx } from "../../utils/cx";
import "./Switch.css";

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  /** Mensagem de erro: marca `aria-invalid` e entra em `aria-describedby`. */
  error?: string;
}

/** Interruptor liga/desliga sobre `<input type="checkbox" role="switch">`. */
export function Switch({ checked, onChange, label, description, error, className, id, ...rest }: SwitchProps) {
  const auto = useId();
  const inputId = id ?? auto;
  const labelId = `${inputId}-label`;
  const descId = `${inputId}-desc`;
  const errorId = `${inputId}-error`;
  const describedBy = [rest["aria-describedby"], description && descId, error && errorId].filter(Boolean).join(" ");
  return (
    <label htmlFor={inputId} className={cx("sn-switch", error && "sn-switch--error", className)}>
      <input
        id={inputId}
        type="checkbox"
        role="switch"
        aria-checked={checked}
        className="sn-switch__input"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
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
