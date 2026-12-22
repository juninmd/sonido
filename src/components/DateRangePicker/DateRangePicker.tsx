import { useId } from "react";
import { cx } from "../../utils/cx";
import { Calendar, type CalendarProps, type DateRange } from "../Calendar";
import { Popover } from "../Popover";
import { useSonido } from "../SonidoProvider";
import "../DatePicker/DatePicker.css";
import "../TextField/TextField.css";
import "./DateRangePicker.css";

export interface DateRangePickerProps extends Pick<CalendarProps, "min" | "max" | "isDisabled" | "weekStartsOn"> {
  label: string;
  value: DateRange;
  onChange: (range: DateRange) => void;
  placeholder?: string;
  hint?: string;
  error?: string;
  /** Atalhos "Últimos N dias" que terminam hoje. Passe `[]` para esconder. Os que saem de `min`/`max` ficam desabilitados. Padrão: 7, 14 e 30. */
  presets?: number[];
  /** Formato de cada data no campo. Padrão: `dateStyle: "medium"` no locale do provider. */
  format?: Intl.DateTimeFormatOptions;
  className?: string;
}

const dayOf = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const today = () => dayOf(new Date());

/** Campo de período: abre um `Calendar` em modo intervalo num `Popover`, com atalhos. Fecha ao completar o intervalo. */
export function DateRangePicker({
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  presets = [7, 14, 30],
  format = { dateStyle: "medium" },
  className,
  ...cal
}: DateRangePickerProps) {
  const id = useId();
  const msgId = `${id}-msg`;
  const { locale, messages } = useSonido();
  const fmt = new Intl.DateTimeFormat(locale, format);
  const text = value.start && value.end ? `${fmt.format(value.start)} – ${fmt.format(value.end)}` : "";
  return (
    <div
      data-slot="date-range-picker"
      className={cx("sn-field", "sn-datepicker", error && "sn-field--error", className)}
    >
      <span id={`${id}-label`} className="sn-field__label">
        {label}
      </span>
      <Popover
        label={messages.chooseRange}
        trigger={(p) => (
          <button
            {...p}
            type="button"
            id={id}
            className="sn-field__control sn-datepicker__trigger"
            aria-labelledby={`${id}-label ${id}`}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? msgId : undefined}
          >
            <span className={cx(!text && "sn-datepicker__placeholder")}>
              {text || placeholder || messages.chooseRange}
            </span>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
              <rect x="3.5" y="5" width="17" height="15" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        )}
      >
        {(close) => (
          <div className="sn-daterange">
            {presets.length > 0 && (
              <div className="sn-daterange__presets">
                {presets.map((n) => {
                  const end = today();
                  const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() - (n - 1));
                  return (
                    <button
                      key={n}
                      type="button"
                      className="sn-daterange__preset"
                      disabled={(!!cal.min && start < dayOf(cal.min)) || (!!cal.max && end > dayOf(cal.max))}
                      onClick={() => {
                        onChange({ start, end });
                        close();
                      }}
                    >
                      {messages.lastDays(n)}
                    </button>
                  );
                })}
              </div>
            )}
            <Calendar
              {...cal}
              autoFocus
              range={value}
              onRangeChange={(r) => {
                onChange(r);
                if (r.end) close();
              }}
            />
          </div>
        )}
      </Popover>
      {(error || hint) && (
        <p id={msgId} className="sn-field__msg">
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
