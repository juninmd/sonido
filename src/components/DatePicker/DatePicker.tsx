import { type ReactNode, useId } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { Calendar, type CalendarProps } from "../Calendar";
import { Popover } from "../Popover";
import { useSonido } from "../SonidoProvider";
import "../TextField/TextField.css";
import "./DatePicker.css";

export interface DatePickerProps extends Pick<CalendarProps, "min" | "max" | "isDisabled" | "weekStartsOn"> {
  label: string;
  value: Date | null;
  onChange: (date: Date | null) => void;
  placeholder?: string;
  hint?: ReactNode;
  error?: string;
  /** Formato da data no campo. Padrão: `dateStyle: "medium"` no locale do provider. */
  format?: Intl.DateTimeFormatOptions;
  /** Mostra "Limpar" no calendário quando há data escolhida; chama `onChange(null)`. */
  clearable?: boolean;
  className?: string;
}

/** Campo de data: abre um `Calendar` num `Popover`. Fecha ao escolher, com Esc ou clique fora. */
export function DatePicker({
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  format = { dateStyle: "medium" },
  clearable = false,
  className,
  ...cal
}: DatePickerProps) {
  const id = useId();
  const msgId = `${id}-msg`;
  const { locale, messages } = useSonido();
  const text = value ? new Intl.DateTimeFormat(locale, format).format(value) : "";
  return (
    <div data-slot="date-picker" className={cx("sn-field", "sn-datepicker", error && "sn-field--error", className)}>
      <span id={`${id}-label`} className="sn-field__label">
        {label}
      </span>
      <Popover
        label={messages.chooseDate}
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
              {text || placeholder || messages.chooseDate}
            </span>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
              <rect x="3.5" y="5" width="17" height="15" rx="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        )}
      >
        {(close) => (
          <div className="sn-datepicker__panel">
            <Calendar
              {...cal}
              autoFocus
              value={value}
              onChange={(d) => {
                onChange(d);
                close();
              }}
            />
            {clearable && value && (
              <Button
                variant="ghost"
                onClick={() => {
                  onChange(null);
                  close();
                }}
              >
                {messages.clear}
              </Button>
            )}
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
