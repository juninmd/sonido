import {
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { anchorName } from "../../utils/anchor";
import { cx } from "../../utils/cx";
import { useActiveScroll } from "../../utils/useActiveScroll";
import { useSonido } from "../SonidoProvider";
import "../TextField/TextField.css";
import "./Combobox.css";

export interface ComboboxOption {
  value: string;
  label: string;
  /** Linha secundária, menor. */
  description?: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface ComboboxProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "className"> {
  label: string;
  options: ComboboxOption[];
  /** Valor escolhido (`null` = nenhum). */
  value: string | null;
  onChange: (value: string | null) => void;
  placeholder?: string;
  hint?: ReactNode;
  error?: string;
  /** Filtro próprio. Padrão: contém o texto, sem diferenciar acento nem caixa. */
  filter?: (option: ComboboxOption, query: string) => boolean;
  /** Mostra botão para limpar a escolha. */
  clearable?: boolean;
  hideLabel?: boolean;
  /** Bloqueia o campo: não abre a lista nem limpa a escolha. */
  disabled?: boolean;
  /** Com `name`, o valor entra em formulários nativos por um campo oculto. */
  name?: string;
  className?: string;
}

const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const defaultFilter = (o: ComboboxOption, q: string) => fold(o.label).includes(fold(q));

/** Campo com sugestões (padrão combobox ARIA 1.2): digite para filtrar, setas para navegar, Enter escolhe. */
export function Combobox({
  label,
  options,
  value,
  onChange,
  placeholder,
  hint,
  error,
  filter = defaultFilter,
  clearable,
  hideLabel,
  disabled,
  name,
  className,
  ...rest
}: ComboboxProps) {
  const id = useId();
  const listId = `${id}-list`;
  const msgId = `${id}-msg`;
  const { messages } = useSonido();
  const selected = options.find((o) => o.value === value) ?? null;
  const [query, setQuery] = useState(selected?.label ?? "");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) setQuery(selected?.label ?? "");
  }, [selected, open]);

  const shown = useMemo(
    () => (query && query !== selected?.label ? options.filter((o) => filter(o, query)) : options),
    [options, query, filter, selected],
  );

  useActiveScroll(list, open, active);

  const openList = () => {
    if (open || disabled) return;
    setActive(
      Math.max(
        0,
        options.findIndex((o) => o.value === value),
      ),
    );
    setOpen(true);
  };

  const choose = (o: ComboboxOption | undefined) => {
    if (!o || o.disabled) return;
    onChange(o.value);
    setQuery(o.label);
    setOpen(false);
  };

  const move = (delta: number) => {
    if (!shown.length) return;
    setOpen(true);
    setActive((a) => {
      let n = a;
      for (let i = 0; i < shown.length; i++) {
        n = (n + delta + shown.length) % shown.length;
        if (!shown[n].disabled) break;
      }
      return n;
    });
  };

  return (
    <div
      data-slot="combobox"
      {...rest}
      style={{ ...rest.style, "--sn-list-anchor": anchorName(id) } as CSSProperties}
      className={cx("sn-field", "sn-combobox", error && "sn-field--error", disabled && "is-disabled", className)}
    >
      <label htmlFor={id} className={hideLabel ? "sn-visually-hidden" : "sn-field__label"}>
        {label}
      </label>
      <div className="sn-field__box">
        <input
          ref={input}
          id={id}
          className="sn-field__control sn-combobox__input"
          role="combobox"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && shown[active] ? `${id}-o-${active}` : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? msgId : undefined}
          placeholder={placeholder}
          disabled={disabled}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={openList}
          onClick={openList}
          onBlur={() => setOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              if (!open) openList();
              else move(1);
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              move(-1);
            } else if (e.key === "Home" && open) {
              setActive(0);
            } else if (e.key === "End" && open) {
              setActive(Math.max(0, shown.length - 1));
            } else if (e.key === "Enter" && open) {
              e.preventDefault();
              choose(shown[active]);
            } else if (e.key === "Escape" && !disabled) {
              // Com algo a fazer aqui, o Esc não chega ao diálogo em volta.
              if (open || (clearable && value !== null)) e.preventDefault();
              if (open) setOpen(false);
              else if (clearable) onChange(null);
            }
          }}
        />
        {clearable && value !== null && !disabled && (
          <button
            type="button"
            className="sn-combobox__clear"
            aria-label={messages.clear}
            onClick={() => {
              onChange(null);
              setQuery("");
              input.current?.focus();
            }}
          >
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        )}
        <svg className="sn-combobox__chev" viewBox="0 0 24 24" width="16" height="16" aria-hidden>
          <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div ref={list} id={listId} role="listbox" aria-label={label} className="sn-combobox__list" hidden={!open}>
          {shown.length === 0 && <div className="sn-combobox__empty">{messages.noResults}</div>}
          {shown.map((o, i) => (
            // biome-ignore lint/a11y/useKeyWithClickEvents: o teclado é tratado no input (aria-activedescendant)
            <div
              key={o.value}
              id={`${id}-o-${i}`}
              role="option"
              tabIndex={-1}
              aria-selected={o.value === value}
              aria-disabled={o.disabled || undefined}
              className={cx("sn-combobox__option", i === active && "is-active")}
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setActive(i)}
              onClick={() => choose(o)}
            >
              {o.icon && (
                <span className="sn-combobox__icon" aria-hidden>
                  {o.icon}
                </span>
              )}
              <span className="sn-combobox__text">
                <span>{o.label}</span>
                {o.description && <small>{o.description}</small>}
              </span>
              {o.value === value && (
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden className="sn-combobox__check">
                  <path d="m5 12 5 5 9-10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              )}
            </div>
          ))}
        </div>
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
