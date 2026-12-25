import { type HTMLAttributes, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "../TextField/TextField.css";
import "./NumberInput.css";

export interface NumberInputProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "className"> {
  label: string;
  value: number | null;
  onChange: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Formato de exibição (ex.: `{ style: "currency", currency: "BRL" }`). Usa o locale do provider. */
  format?: Intl.NumberFormatOptions;
  hint?: ReactNode;
  error?: string;
  disabled?: boolean;
  /** Com `name`, o número cru (sem formatação) entra em formulários nativos por um campo oculto. */
  name?: string;
  className?: string;
}

/** Interpreta texto no formato do locale ("1.234,5" em pt-BR). */
export function parseLocaleNumber(text: string, locale = "pt-BR"): number | null {
  const parts = new Intl.NumberFormat(locale).formatToParts(12345.6);
  const group = parts.find((p) => p.type === "group")?.value ?? ",";
  const dec = parts.find((p) => p.type === "decimal")?.value ?? ".";
  const clean = text
    .replace(/[^\d\-.,\s  ]/g, "")
    // Só é milhar quando seguido de exatamente 3 dígitos ("1.234"); "1.5" é decimal.
    .replace(new RegExp(`${group.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=\\d{3}(?!\\d))`, "g"), "")
    .replace(/[\s  ]/g, "")
    .replace(dec, ".");
  if (clean === "" || clean === "-") return null;
  const n = Number(clean);
  return Number.isFinite(n) ? n : null;
}

const decimalsOf = (n: number) => (String(n).split(".")[1] ?? "").length;

/** Campo numérico com − e + (spinbutton ARIA): setas, PageUp/PageDown e Home/End. Entende vírgula decimal. */
export function NumberInput({
  label,
  value,
  onChange,
  min = Number.NEGATIVE_INFINITY,
  max = Number.POSITIVE_INFINITY,
  step = 1,
  format,
  hint,
  error,
  disabled,
  name,
  className,
  ...rest
}: NumberInputProps) {
  const id = useId();
  const msgId = `${id}-msg`;
  const { locale, messages } = useSonido();
  const fmt = (n: number | null) => (n === null ? "" : new Intl.NumberFormat(locale, format).format(n));
  const [text, setText] = useState(fmt(value));
  const [editing, setEditing] = useState(false);
  // Só o que a pessoa digitou volta para o valor: reler o texto formatado perderia casas (1.234,567 → 1.234,57).
  const dirty = useRef(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: reformata só quando o valor externo muda
  useEffect(() => {
    if (!editing) setText(fmt(value));
  }, [value, editing, locale]);

  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const percent = format?.style === "percent";
  /** O valor na tela: o texto digitado, se houver, ou o valor atual. */
  const typed = (): number | null => {
    if (!dirty.current) return value;
    const n = parseLocaleNumber(text, locale);
    return n !== null && percent ? Number((n / 100).toPrecision(15)) : n;
  };
  const bump = (d: number) => {
    const base = typed() ?? (Number.isFinite(min) ? min : 0);
    dirty.current = false;
    onChange(clamp(Number((base + d).toFixed(Math.max(decimalsOf(step), decimalsOf(base))))));
  };

  const jump = (n: number) => {
    dirty.current = false;
    onChange(n);
  };

  return (
    <div
      data-slot="number-input"
      {...rest}
      className={cx("sn-field", "sn-number", error && "sn-field--error", className)}
    >
      <label htmlFor={id} className="sn-field__label">
        {label}
      </label>
      <div className="sn-field__box sn-number__box">
        <button
          type="button"
          tabIndex={-1}
          className="sn-number__btn"
          aria-label={messages.decrement}
          disabled={disabled || (value !== null && value <= min)}
          onClick={() => bump(-step)}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
            <path d="M6 12h12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </button>
        <input
          id={id}
          className="sn-field__control sn-number__input"
          role="spinbutton"
          inputMode="decimal"
          autoComplete="off"
          aria-valuenow={value ?? undefined}
          aria-valuemin={Number.isFinite(min) ? min : undefined}
          aria-valuemax={Number.isFinite(max) ? max : undefined}
          aria-valuetext={value === null ? undefined : fmt(value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? msgId : undefined}
          disabled={disabled}
          value={text}
          onFocus={() => setEditing(true)}
          onChange={(e) => {
            dirty.current = true;
            setText(e.target.value);
          }}
          onBlur={() => {
            setEditing(false);
            if (!dirty.current) return;
            const n = typed();
            dirty.current = false;
            onChange(n === null ? null : clamp(n));
          }}
          onKeyDown={(e) => {
            const big = step * 10;
            const k: Record<string, () => void> = {
              ArrowUp: () => bump(step),
              ArrowDown: () => bump(-step),
              PageUp: () => bump(big),
              PageDown: () => bump(-big),
              ...(Number.isFinite(min) && { Home: () => jump(min) }),
              ...(Number.isFinite(max) && { End: () => jump(max) }),
            };
            if (k[e.key]) {
              e.preventDefault();
              setEditing(false);
              k[e.key]();
            } else if (e.key === "Enter") {
              (e.target as HTMLInputElement).blur();
            }
          }}
        />
        <button
          type="button"
          tabIndex={-1}
          className="sn-number__btn"
          aria-label={messages.increment}
          disabled={disabled || (value !== null && value >= max)}
          onClick={() => bump(step)}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
            <path d="M6 12h12M12 6v12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      {(error || hint) && (
        <p id={msgId} className="sn-field__msg">
          {error ?? hint}
        </p>
      )}
      {name && <input type="hidden" name={name} value={value ?? ""} disabled={disabled} />}
    </div>
  );
}
