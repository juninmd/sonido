import { type HTMLAttributes, useId } from "react";
import { cx } from "../../utils/cx";
import "../Checkbox/Checkbox.css";
import "./RadioGroup.css";

export interface RadioOption<K extends string> {
  value: K;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps<K extends string> extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "className"> {
  label: string;
  options: RadioOption<K>[];
  value: K;
  onChange: (value: K) => void;
  /** `list` = rádios clássicos; `cards` = opções em cartão. */
  variant?: "list" | "cards";
  /** Mensagem de erro do grupo: marca `aria-invalid` nos rádios e entra em `aria-describedby`. */
  error?: string;
  /** Com `name`, a opção marcada entra em formulários nativos. */
  name?: string;
  className?: string;
}

/** Grupo de rádio nativo (setas funcionam sozinhas). */
export function RadioGroup<K extends string>({
  label,
  options,
  value,
  onChange,
  variant = "list",
  error,
  name: nameProp,
  className,
  ...rest
}: RadioGroupProps<K>) {
  const uid = useId();
  const name = nameProp ?? uid;
  const errorId = `${uid}-error`;
  return (
    <fieldset
      data-slot="radio-group"
      {...rest}
      className={cx("sn-radio-group", `sn-radio-group--${variant}`, className)}
    >
      <legend className="sn-radio-group__legend">{label}</legend>
      {options.map((o) => {
        const descId = `${uid}-${o.value}-desc`;
        const labelId = `${uid}-${o.value}-label`;
        return (
          <label key={o.value} className="sn-radio" data-checked={value === o.value || undefined}>
            <input
              type="radio"
              className="sn-radio__input"
              name={name}
              value={o.value}
              checked={value === o.value}
              disabled={o.disabled}
              onChange={() => onChange(o.value)}
              aria-invalid={error ? true : undefined}
              aria-labelledby={labelId}
              aria-describedby={[o.description && descId, error && errorId].filter(Boolean).join(" ") || undefined}
            />
            <span className="sn-radio__dot" aria-hidden />
            <span className="sn-radio__text">
              <span id={labelId} className="sn-radio__label">
                {o.label}
              </span>
              {o.description && (
                <span id={descId} className="sn-radio__desc">
                  {o.description}
                </span>
              )}
            </span>
          </label>
        );
      })}
      {error && (
        <p id={errorId} className="sn-radio-group__error">
          {error}
        </p>
      )}
    </fieldset>
  );
}
