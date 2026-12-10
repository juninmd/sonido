import { type FieldsetHTMLAttributes, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./DateInput.css";

/** Para limpar um campo preenchido pela metade (ou trocar de registro), troque a `key`. */
export interface DateInputProps extends Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange" | "defaultValue"> {
  /** Legenda do grupo, ex.: "Data de nascimento". */
  label: string;
  /** Data em `AAAA-MM-DD`, ou `""` (controlado). */
  value?: string;
  defaultValue?: string;
  /** Recebe `AAAA-MM-DD` quando a data está completa e existe; senão `""`. */
  onChange?: (value: string) => void;
  hint?: ReactNode;
  error?: string;
  /** Com `name`, o valor entra no formulário por um campo oculto. */
  name?: string;
}

type Part = "day" | "month" | "year";
type Parts = Record<Part, string>;

const EMPTY: Parts = { day: "", month: "", year: "" };
const SIZE: Record<Part, number> = { day: 2, month: 2, year: 4 };

const split = (iso: string): Parts => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? { year: m[1] as string, month: m[2] as string, day: m[3] as string } : EMPTY;
};

/** `AAAA-MM-DD` quando as três partes formam uma data real (31/02 não passa). */
function toIso({ day, month, year }: Parts): string {
  if (!day || !month || year.length !== 4) return "";
  const iso = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  const date = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(iso) ? iso : "";
}

/** Data digitada em três campos, na ordem do idioma. Melhor que calendário para datas conhecidas, como nascimento. */
export function DateInput({
  label,
  value,
  defaultValue = "",
  onChange,
  hint,
  error,
  name,
  className,
  ...rest
}: DateInputProps) {
  const { locale, messages } = useSonido();
  const id = useId();
  const [parts, setParts] = useState<Parts>(() => split(value ?? defaultValue));
  const refs = useRef<Partial<Record<Part, HTMLInputElement | null>>>({});
  const order = new Intl.DateTimeFormat(locale)
    .formatToParts(new Date(2026, 10, 28))
    .map((p) => p.type)
    .filter((t): t is Part => t === "day" || t === "month" || t === "year");

  // O valor de fora só substitui o que está digitado quando representa outra data.
  useEffect(() => {
    if (value === undefined) return;
    setParts((p) => (toIso(p) === value ? p : split(value)));
  }, [value]);

  const iso = toIso(parts);
  const complete = parts.day !== "" && parts.month !== "" && parts.year.length === 4;
  const message = error ?? (complete && !iso ? messages.invalid(label) : undefined);

  const commit = (next: Parts) => {
    setParts(next);
    onChange?.(toIso(next));
  };
  const focusAt = (i: number) => refs.current[order[i] as Part]?.focus();

  return (
    <fieldset
      data-slot="date-input"
      className={cx("sn-dateinput", message && "sn-dateinput--error", className)}
      aria-describedby={message || hint ? `${id}-msg` : undefined}
      {...rest}
    >
      <legend className="sn-dateinput__legend">{label}</legend>
      <div className="sn-dateinput__row">
        {order.map((part, i) => (
          <label key={part} className={`sn-dateinput__part sn-dateinput__part--${part}`}>
            <span>{messages.dateParts[part]}</span>
            <input
              ref={(el) => {
                refs.current[part] = el;
              }}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={parts[part]}
              aria-invalid={message ? true : undefined}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, "").slice(0, SIZE[part]);
                commit({ ...parts, [part]: digits });
                if (digits.length === SIZE[part] && i < order.length - 1) focusAt(i + 1);
              }}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !parts[part] && i > 0) {
                  e.preventDefault();
                  focusAt(i - 1);
                }
              }}
              onPaste={(e) => {
                // Colar "28/11/2026" ou "2026-11-28" preenche os três campos.
                const text = e.clipboardData.getData("text").trim();
                const nums = text.match(/\d+/g);
                if (nums?.length !== 3) return;
                e.preventDefault();
                const keys: Part[] = nums[0]?.length === 4 ? ["year", "month", "day"] : order;
                commit(Object.fromEntries(keys.map((k, j) => [k, nums[j]?.slice(0, SIZE[k])])) as Parts);
              }}
            />
          </label>
        ))}
      </div>
      {name && <input type="hidden" name={name} value={iso} />}
      {(message || hint) && (
        <p id={`${id}-msg`} className="sn-dateinput__msg" role={message ? "alert" : undefined}>
          {message ?? hint}
        </p>
      )}
    </fieldset>
  );
}
