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
import { buildOptions, formatTime, parseTyped, resolveCycle, toHHMM, toMinutes } from "./time-utils";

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

  const cycle = useMemo(() => resolveCycle(hourCycle, locale), [hourCycle, locale]);

  const startMin = toMinutes(min) ?? 0;
  const endParsed = toMinutes(max);
  const endMin = endParsed !== null && endParsed > startMin ? endParsed : 1439;
  const listStep = Math.max(1, step);
  const options = useMemo(() => buildOptions(startMin, endMin, listStep), [startMin, endMin, listStep]);

  const controlled = valueProp !== undefined;
  const [inner, setInner] = useState<number | null>(() => toMinutes(defaultValue));
  const value = controlled ? toMinutes(valueProp) : inner;
  const [text, setText] = useState(() => (value !== null ? formatTime(value, locale, cycle) : ""));
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(-1);
  // Quem digitou confirma o texto com Enter; o item destacado só vale depois das setas.
  const typing = useRef(false);
  const lastGood = useRef<number | null>(value);
  const focused = useRef(false);
  // Só o que a pessoa digitou vira valor: sair do campo sem editar não avisa mudança.
  const dirty = useRef(false);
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

  const showLastGood = () => {
    dirty.current = false;
    setText(lastGood.current !== null ? formatTime(lastGood.current, locale, cycle) : "");
  };

  const apply = (mins: number | null) => {
    lastGood.current = mins;
    if (!controlled) setInner(mins);
    showLastGood();
    onChange?.(mins !== null ? toHHMM(mins) : null);
  };

  const commitText = () => {
    if (!dirty.current) {
      showLastGood();
      return;
    }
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
    dirty.current = true;
    setText(raw);
    const parsed = parseTyped(raw, locale);
    typing.current = true;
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
      typing.current = false;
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
      typing.current = false;
      if (!open) setOpen(true);
      setHighlight((h) =>
        Math.min(options.length - 1, Math.max(0, (h === -1 ? 0 : h) + (e.key === "PageDown" ? perHour : -perHour))),
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (open && !typing.current && options[highlight] !== undefined) pick(options[highlight]);
      else {
        commitText();
        setOpen(false);
      }
    } else if (e.key === "Escape") {
      // Fecha só a lista, não o diálogo em volta.
      if (open) {
        e.preventDefault();
        setOpen(false);
      } else showLastGood();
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
          inputMode={cycle === 12 ? "text" : "numeric"}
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
      {name && <input type="hidden" name={name} value={value !== null ? toHHMM(value) : ""} disabled={disabled} />}
    </div>
  );
}
