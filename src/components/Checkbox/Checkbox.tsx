import { type InputHTMLAttributes, useEffect, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import "./Checkbox.css";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  /** Controlado: passe `checked` e `onChange`. Sem `checked`, o estado fica interno. */
  checked?: boolean;
  /** Valor inicial no modo não controlado. */
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label: string;
  description?: string;
  /** Mensagem de erro: marca `aria-invalid` e entra em `aria-describedby`. */
  error?: string;
  /** Estado misto (ex.: "selecionar todos" parcial). */
  indeterminate?: boolean;
}

/** Caixa de seleção com traço animado. Use quando a escolha precisa de "Salvar". */
export function Checkbox({
  checked,
  defaultChecked = false,
  onChange,
  label,
  description,
  error,
  indeterminate,
  className,
  id,
  ...rest
}: CheckboxProps) {
  const auto = useId();
  const inputId = id ?? auto;
  const labelId = `${inputId}-label`;
  const descId = `${inputId}-desc`;
  const errorId = `${inputId}-error`;
  const describedBy = [rest["aria-describedby"], description && descId, error && errorId].filter(Boolean).join(" ");
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = !!indeterminate;
  }, [indeterminate]);
  return (
    <label data-slot="checkbox" htmlFor={inputId} className={cx("sn-check", error && "sn-check--error", className)}>
      <input
        ref={ref}
        id={inputId}
        type="checkbox"
        className="sn-check__input"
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
      <span className="sn-check__box" aria-hidden>
        <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14">
          {indeterminate ? (
            <path d="M4 8h8" className="sn-check__mark" />
          ) : (
            <path d="m3.5 8.5 3 3 6-7" className="sn-check__mark" />
          )}
        </svg>
      </span>
      <span className="sn-check__text">
        <span id={labelId} className="sn-check__label">
          {label}
        </span>
        {description && (
          <span id={descId} className="sn-check__desc">
            {description}
          </span>
        )}
        {error && (
          <span id={errorId} className="sn-check__error">
            {error}
          </span>
        )}
      </span>
    </label>
  );
}
