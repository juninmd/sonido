import {
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { anchorName } from "../../utils/anchor";
import { cx } from "../../utils/cx";
import { type TypeaheadState, typeaheadIndex } from "../../utils/typeahead";
import "../TextField/TextField.css";
import "./SelectMenu.css";

export interface SelectMenuOption {
  value: string;
  label: string;
  /** Linha secundária, menor. */
  description?: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface SelectMenuProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "className"> {
  label: string;
  options: SelectMenuOption[];
  /** Valor escolhido (`""` ou um valor que não existe = nenhum). */
  value: string;
  onChange: (value: string) => void;
  /** Texto mostrado enquanto nada está escolhido. */
  placeholder?: string;
  hint?: ReactNode;
  /** Mensagem de erro: marca `aria-invalid` e substitui a dica. */
  error?: string;
  /** Versão compacta (32px) para uso em linha. */
  compact?: boolean;
  /** Esconde o rótulo visualmente; ele continua lido por leitores de tela. */
  hideLabel?: boolean;
  disabled?: boolean;
  /** Com `name`, o valor entra em formulários nativos por um campo oculto. */
  name?: string;
  className?: string;
}

/**
 * Select personalizado (padrão "select-only combobox" do WAI-ARIA APG): botão que abre uma lista
 * com o visual do tema. Setas, Home, End, Enter, Espaço, Esc e busca por digitação funcionam como
 * no `<select>` nativo. Para formulários simples no celular, o `Select` nativo continua disponível.
 */
export function SelectMenu({
  label,
  options,
  value,
  onChange,
  placeholder,
  hint,
  error,
  compact,
  hideLabel,
  disabled,
  name,
  className,
  ...rest
}: SelectMenuProps) {
  const id = useId();
  const listId = `${id}-list`;
  const msgId = `${id}-msg`;
  const labelId = `${id}-label`;
  const selected = options.find((o) => o.value === value) ?? null;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const typeahead = useRef<TypeaheadState>({ text: "", at: 0 });
  const enabled = useMemo(() => options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0), [options]);

  const openAt = (i: number) => {
    if (disabled || enabled.length === 0) return;
    setActive(i);
    setOpen(true);
  };
  const firstActive = () => {
    const sel = options.findIndex((o) => o.value === value && !o.disabled);
    return sel >= 0 ? sel : (enabled[0] ?? 0);
  };
  const choose = (i: number) => {
    const o = options[i];
    if (!o || o.disabled) return;
    onChange(o.value);
    setOpen(false);
    trigger.current?.focus();
  };
  const move = (from: number, d: number) => {
    const pos = enabled.indexOf(from);
    return enabled[(pos + d + enabled.length) % enabled.length];
  };

  useEffect(() => {
    if (!open) return;
    const off = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", off);
    return () => document.removeEventListener("pointerdown", off);
  }, [open]);

  useEffect(() => {
    if (open)
      list.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView?.({ block: "nearest" });
  }, [open, active]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key;
    if (!open) {
      if (k === "ArrowDown" || k === "ArrowUp" || k === "Enter" || k === " ") {
        e.preventDefault();
        openAt(firstActive());
      } else if (k === "Home" || k === "End") {
        e.preventDefault();
        openAt(k === "Home" ? enabled[0] : enabled[enabled.length - 1]);
      } else if (k.length === 1) {
        const i = typeaheadIndex(
          options.map((o) => (o.disabled ? "" : o.label)),
          options.findIndex((o) => o.value === value),
          typeahead.current,
          k,
        );
        if (i >= 0) onChange(options[i].value);
      }
      return;
    }
    switch (k) {
      case "ArrowDown":
        e.preventDefault();
        setActive(move(active, 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive(move(active, -1));
        break;
      case "Home":
        e.preventDefault();
        setActive(enabled[0]);
        break;
      case "End":
        e.preventDefault();
        setActive(enabled[enabled.length - 1]);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        choose(active);
        break;
      case "Escape":
        e.preventDefault();
        setOpen(false);
        break;
      case "Tab":
        // Como no select nativo: Tab confirma a opção ativa e segue o foco.
        if (!options[active]?.disabled) onChange(options[active].value);
        setOpen(false);
        break;
      default: {
        const i = typeaheadIndex(
          options.map((o) => (o.disabled ? "" : o.label)),
          active,
          typeahead.current,
          k,
        );
        if (k.length === 1 && k !== " ") {
          e.preventDefault();
          if (i >= 0) setActive(i);
        }
      }
    }
  };

  return (
    <div
      data-slot="select-menu"
      {...rest}
      ref={root}
      style={{ ...rest.style, "--sn-list-anchor": anchorName(id) } as CSSProperties}
      className={cx(
        "sn-field",
        "sn-selectmenu",
        compact && "sn-field--compact",
        error && "sn-field--error",
        disabled && "is-disabled",
        className,
      )}
    >
      <span id={labelId} className={hideLabel ? "sn-visually-hidden" : "sn-field__label"}>
        {label}
      </span>
      <div className="sn-field__box">
        <button
          ref={trigger}
          type="button"
          role="combobox"
          className="sn-field__control sn-selectmenu__trigger"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-labelledby={labelId}
          aria-describedby={error || hint ? msgId : undefined}
          aria-invalid={error ? true : undefined}
          aria-activedescendant={open ? `${id}-o${active}` : undefined}
          disabled={disabled}
          onClick={() => (open ? setOpen(false) : openAt(firstActive()))}
          onKeyDown={onKey}
        >
          <span className={cx("sn-selectmenu__value", !selected && "is-placeholder")}>
            {selected?.icon && <span className="sn-selectmenu__icon">{selected.icon}</span>}
            <span>{selected ? selected.label : (placeholder ?? " ")}</span>
          </span>
          <svg className="sn-selectmenu__chev" viewBox="0 0 24 24" width="18" height="18" aria-hidden>
            <path
              d="m6 9 6 6 6-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        {open && (
          <div ref={list} id={listId} role="listbox" aria-labelledby={labelId} className="sn-selectmenu__list">
            {options.map((o, i) => (
              // biome-ignore lint/a11y/useFocusableInteractive: o foco fica no gatilho e a opção ativa vai por aria-activedescendant
              // biome-ignore lint/a11y/useKeyWithClickEvents: o teclado é tratado no gatilho (aria-activedescendant)
              <div
                key={o.value}
                id={`${id}-o${i}`}
                role="option"
                data-index={i}
                aria-selected={o.value === value}
                aria-disabled={o.disabled || undefined}
                className={cx("sn-selectmenu__option", i === active && "is-active")}
                onPointerMove={() => !o.disabled && setActive(i)}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => choose(i)}
              >
                {o.icon && <span className="sn-selectmenu__icon">{o.icon}</span>}
                <span className="sn-selectmenu__text">
                  {o.label}
                  {o.description && <small>{o.description}</small>}
                </span>
                {o.value === value && (
                  <svg className="sn-selectmenu__check" viewBox="0 0 24 24" width="16" height="16" aria-hidden>
                    <path
                      d="m5 12 5 5 9-10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      {name && <input type="hidden" name={name} value={value} />}
      {(error || hint) && (
        <p id={msgId} className="sn-field__msg">
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
