import {
  type ChangeEvent,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "../TextField/TextField.css";
import "./TimePicker.css";

export interface TimePickerProps {
  /** Rótulo do campo, ligado ao input e à lista. */
  label: string;
  /** Hora escolhida como "HH:mm" (24h, como o input nativo). Presente, torna o campo controlado; `null` mostra o placeholder. */
  value?: string | null;
  defaultValue?: string | null;
  /** Chamado com "HH:mm" ao escolher ou digitar, ou `null` ao limpar. */
  onChange?: (value: string | null) => void;
  /** Minutos entre os horários da lista, contados desde `min`. Digitar pode sair da grade. Padrão 15. */
  step?: number;
  /** Horário mais cedo, "HH:mm" (a lista começa aqui). */
  min?: string;
  /** Horário mais tarde, "HH:mm"; ignorado quando anterior ao mínimo. */
  max?: string;
  /** 12 ou 24 horas na exibição; por padrão, o do locale. */
  hourCycle?: 12 | 24;
  /** Locale BCP 47 para escrever a hora; por padrão, o do `SonidoProvider`. */
  locale?: string;
  placeholder?: string;
  hint?: ReactNode;
  /** Mensagem de erro: marca `aria-invalid` e substitui a dica. */
  error?: string;
  /** Mostra "Opcional" ao lado do rótulo. */
  optional?: boolean;
  hideLabel?: boolean;
  disabled?: boolean;
  /** Envia "HH:mm" com um formulário (input escondido). */
  name?: string;
  /** Marca `aria-required`. */
  required?: boolean;
  id?: string;
  "aria-label"?: string;
  className?: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

function toMinutes(raw: string | null | undefined): number | null {
  if (!raw) return null;
  const m = raw.trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return null;
  return h * 60 + min;
}

function toHHMM(mins: number): string {
  return `${pad(Math.floor(mins / 60))}:${pad(mins % 60)}`;
}

function formatTime(mins: number, locale: string, cycle: 12 | 24): string {
  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    hourCycle: cycle === 12 ? "h11" : "h23",
  }).format(new Date(2000, 0, 1, 0, mins));
}

function dayPeriodWords(locale: string): { am: string; pm: string } {
  const fmt = new Intl.DateTimeFormat(locale, { hour: "numeric", hourCycle: "h12" });
  const word = (hour: number) =>
    fmt
      .formatToParts(new Date(2000, 0, 1, hour))
      .find((p) => p.type === "dayPeriod")
      ?.value.toLowerCase() ?? "";
  return { am: word(9), pm: word(21) };
}

/** Entende "9", "930", "9:30 pm", "21.30" e as palavras AM/PM do locale. */
function parseTyped(raw: string, locale: string): number | null {
  let text = raw.trim().toLowerCase();
  if (!text) return null;
  const words = dayPeriodWords(locale);
  let period: "am" | "pm" | null = null;
  const suffix = text.match(/(am|pm|a\.m\.|p\.m\.)\.?\s*$/);
  if (suffix) {
    const s = suffix[1].replace(/\./g, "");
    period = s === "pm" ? "pm" : "am";
    text = text.slice(0, suffix.index).trim();
  } else if (words.am && text.endsWith(words.am)) {
    period = "am";
    text = text.slice(0, -words.am.length).trim();
  } else if (words.pm && text.endsWith(words.pm)) {
    period = "pm";
    text = text.slice(0, -words.pm.length).trim();
  }
  text = text.replace(/^(\d{1,2})\.(\d{2})$/, "$1:$2");

  let hour: number;
  let minute = 0;
  const colon = text.match(/^(\d{1,2}):(\d{2})$/);
  if (colon) {
    hour = Number(colon[1]);
    minute = Number(colon[2]);
  } else if (/^\d{1,2}$/.test(text)) {
    hour = Number(text);
  } else if (/^\d{3}$/.test(text)) {
    hour = Number(text[0]);
    minute = Number(text.slice(1));
  } else if (/^\d{4}$/.test(text)) {
    hour = Number(text.slice(0, 2));
    minute = Number(text.slice(2));
  } else {
    return null;
  }
  if (minute > 59) return null;
  if (period) {
    if (hour < 1 || hour > 12) return null;
    if (period === "am") hour = hour === 12 ? 0 : hour;
    else if (hour !== 12) hour += 12;
  } else if (hour > 23) {
    return null;
  }
  return hour * 60 + minute;
}

/** Campo de hora do dia: digite ou escolha da lista, no mesmo visual do `TextField`. */
export function TimePicker({
  label,
  value: valueProp,
  defaultValue = null,
  onChange,
  step = 15,
  min,
  max,
  hourCycle,
  locale: localeProp,
  placeholder,
  hint,
  error,
  optional = false,
  hideLabel = false,
  disabled = false,
  name,
  required = false,
  id: idProp,
  "aria-label": ariaLabel,
  className,
}: TimePickerProps) {
  const { locale: ctxLocale, messages } = useSonido();
  const locale = localeProp ?? ctxLocale;
  const autoId = useId();
  const id = idProp ?? autoId;
  const listId = `${id}-list`;
  const msgId = `${id}-msg`;
  const labelId = `${id}-label`;

  const cycle: 12 | 24 = useMemo(() => {
    if (hourCycle) return hourCycle;
    const resolved = new Intl.DateTimeFormat(locale).resolvedOptions().hourCycle;
    return resolved === "h11" || resolved === "h12" ? 12 : 24;
  }, [hourCycle, locale]);

  const startMin = toMinutes(min) ?? 0;
  const endParsed = toMinutes(max);
  const endMin = endParsed !== null && endParsed > startMin ? endParsed : 1439;
  const listStep = Math.max(1, step);
  const options = useMemo(() => {
    const effStep = Math.max(listStep, Math.ceil((endMin - startMin + 1) / 288));
    const list: number[] = [];
    for (let t = startMin; t <= endMin; t += effStep) list.push(t);
    if (list[list.length - 1] !== endMin) list.push(endMin);
    return list;
  }, [startMin, endMin, listStep]);

  const controlled = valueProp !== undefined;
  const [inner, setInner] = useState<number | null>(() => toMinutes(defaultValue));
  const value = controlled ? toMinutes(valueProp) : inner;
  const [text, setText] = useState(() => (value !== null ? formatTime(value, locale, cycle) : ""));
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(-1);
  const lastGood = useRef<number | null>(value);
  const focused = useRef(false);
  const listRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLDivElement | null>>([]);

  const placeholderText = placeholder ?? formatTime(9 * 60, locale, cycle);

  // Valor vindo de fora atualiza o campo quando ele não está em foco.
  const valueKey = value === null ? "" : toHHMM(value);
  const prevValueKey = useRef(valueKey);
  useEffect(() => {
    if (prevValueKey.current === valueKey) return;
    prevValueKey.current = valueKey;
    lastGood.current = value;
    if (!focused.current) setText(value !== null ? formatTime(value, locale, cycle) : "");
  }, [valueKey, value, locale, cycle]);

  useEffect(() => {
    if (!open || highlight < 0) return;
    const el = optionRefs.current[highlight];
    const list = listRef.current;
    if (!el || !list) return;
    const top = el.offsetTop;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (top + el.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = top + el.offsetHeight - list.clientHeight;
  }, [open, highlight]);

  const nearestAtOrBelow = (mins: number) => {
    let idx = 0;
    for (let i = 0; i < options.length; i++) {
      if (options[i] <= mins) idx = i;
      else break;
    }
    return idx;
  };

  const apply = (mins: number | null) => {
    lastGood.current = mins;
    if (!controlled) setInner(mins);
    setText(mins !== null ? formatTime(mins, locale, cycle) : "");
    onChange?.(mins !== null ? toHHMM(mins) : null);
  };

  const commitText = () => {
    if (!text.trim()) {
      apply(null);
      return;
    }
    const parsed = parseTyped(text, locale);
    if (parsed === null || parsed < startMin || parsed > endMin) {
      apply(lastGood.current);
      return;
    }
    apply(parsed);
  };

  const pick = (mins: number) => {
    apply(mins);
    setOpen(false);
  };

  const openList = (fromMinutes: number) => {
    setOpen(true);
    setHighlight(nearestAtOrBelow(fromMinutes));
  };

  const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setText(raw);
    const parsed = parseTyped(raw, locale);
    if (parsed !== null && parsed >= startMin && parsed <= endMin) {
      setHighlight(nearestAtOrBelow(parsed));
      if (open) return;
      setOpen(true);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    const perHour = Math.max(1, Math.round(60 / listStep));
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const dir = e.key === "ArrowDown" ? 1 : -1;
      if (!open) {
        const base =
          value ??
          (() => {
            const now = new Date();
            return now.getHours() * 60 + now.getMinutes();
          })();
        openList(base + (dir > 0 ? 0 : -listStep));
      } else {
        setHighlight((h) =>
          Math.min(options.length - 1, Math.max(0, (h === -1 ? nearestAtOrBelow(value ?? startMin) : h) + dir)),
        );
      }
    } else if (e.key === "PageDown" || e.key === "PageUp") {
      e.preventDefault();
      if (!open) setOpen(true);
      setHighlight((h) =>
        Math.min(options.length - 1, Math.max(0, (h === -1 ? 0 : h) + (e.key === "PageDown" ? perHour : -perHour))),
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (open && highlight >= 0 && options[highlight] !== undefined) pick(options[highlight]);
      else commitText();
    } else if (e.key === "Escape") {
      if (open) setOpen(false);
      else setText(lastGood.current !== null ? formatTime(lastGood.current, locale, cycle) : "");
    }
  };

  const onBlur = (_e: FocusEvent<HTMLInputElement>) => {
    focused.current = false;
    commitText();
    setOpen(false);
  };

  return (
    <div data-slot="time-picker" className={cx("sn-field", "sn-timepicker", error && "sn-field--error", className)}>
      <label id={labelId} htmlFor={id} className={hideLabel ? "sn-visually-hidden" : "sn-field__label"}>
        {label}
        {optional && <span className="sn-timepicker__optional">{messages.optional}</span>}
      </label>
      <div className="sn-timepicker__box">
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && highlight >= 0 ? `${listId}-opt-${highlight}` : undefined}
          aria-labelledby={ariaLabel ? undefined : labelId}
          aria-label={ariaLabel}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? msgId : undefined}
          aria-required={required || undefined}
          className="sn-field__control sn-timepicker__input"
          value={text}
          placeholder={placeholderText}
          disabled={disabled}
          autoComplete="off"
          spellCheck={false}
          onChange={onInputChange}
          onKeyDown={onKeyDown}
          onFocus={() => {
            focused.current = true;
          }}
          onBlur={onBlur}
        />
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden
          className="sn-timepicker__clock"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
        {open && (
          <div ref={listRef} id={listId} role="listbox" aria-label={label} className="sn-timepicker__list">
            {options.map((mins, i) => (
              // biome-ignore lint/a11y/useFocusableInteractive lint/a11y/useKeyWithClickEvents: padrão combobox com aria-activedescendant; o foco fica no input
              <div
                key={mins}
                ref={(el) => {
                  optionRefs.current[i] = el;
                }}
                id={`${listId}-opt-${i}`}
                role="option"
                aria-selected={mins === value}
                className={cx(
                  "sn-timepicker__option",
                  i === highlight && "sn-timepicker__option--highlighted",
                  mins === value && "sn-timepicker__option--selected",
                )}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(mins)}
                onMouseEnter={() => setHighlight(i)}
              >
                {formatTime(mins, locale, cycle)}
              </div>
            ))}
          </div>
        )}
      </div>
      {(error || hint) && (
        <p id={msgId} className="sn-field__msg">
          {error ?? hint}
        </p>
      )}
      {name && <input type="hidden" name={name} value={value !== null ? toHHMM(value) : ""} readOnly />}
    </div>
  );
}
