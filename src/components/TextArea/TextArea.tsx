import {
  type ChangeEvent,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  type TextareaHTMLAttributes,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "../TextField/TextField.css";
import "./TextArea.css";

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Rótulo do campo, ligado ao textarea. */
  label: string;
  /** Texto de apoio abaixo do campo; o erro toma o lugar dele. */
  hint?: ReactNode;
  /** Mensagem de erro: marca `aria-invalid` e substitui a dica. */
  error?: string;
  /** Mostra "Opcional" ao lado do rótulo. */
  optional?: boolean;
  /** Esconde o rótulo visualmente; ele continua lido por leitores de tela. */
  hideLabel?: boolean;
  /** Mostra "120/2.000" abaixo do campo, em vermelho quando o texto passa do `maxLength`. */
  counter?: boolean;
  /** Linhas quando vazio ou curto. Padrão 3. */
  minRows?: number;
  /** Linhas até onde o campo cresce antes de rolar por dentro. Padrão 10. */
  maxRows?: number;
  /** Botão no canto que dá mais espaço ao campo (e de volta). */
  expandable?: boolean;
  /** Linhas enquanto expandido. Padrão 16. */
  expandedRows?: number;
  /** Estado expandido controlado; combine com `onExpandedChange`. */
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Ctrl+Enter (Cmd+Enter no Mac) chama isto com o texto atual. Enter sozinho quebra linha. */
  onSubmitShortcut?: (value: string) => void;
  /** Classe extra no textarea. */
  controlClassName?: string;
}

/** O navegador cresce o textarea sozinho onde há `field-sizing: content` (Baseline 2026). */
function supportsFieldSizing(): boolean {
  return typeof CSS !== "undefined" && typeof CSS.supports === "function" && CSS.supports("field-sizing: content");
}

/** Área de texto multilinha: cresce com o texto até `maxRows`, com contador, expandir e atalho de envio. */
export function TextArea({
  label,
  hint,
  error,
  optional,
  hideLabel,
  counter = false,
  minRows = 3,
  maxRows = 10,
  expandable = false,
  expandedRows = 16,
  expanded: expandedProp,
  onExpandedChange,
  onSubmitShortcut,
  controlClassName,
  className,
  id: idProp,
  rows,
  value,
  defaultValue,
  onChange,
  onKeyDown,
  maxLength,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  style: styleProp,
  ...rest
}: TextAreaProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const msgId = `${id}-msg`;
  const countId = `${id}-count`;
  const { locale, messages } = useSonido();
  const ref = useRef<HTMLTextAreaElement>(null);
  const [innerExpanded, setInnerExpanded] = useState(false);
  const expanded = expandedProp ?? innerExpanded;
  const [innerValue, setInnerValue] = useState<string>(() => String(defaultValue ?? ""));
  const text = value === undefined ? innerValue : String(value);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Com field-sizing o CSS cuida da altura (min/max em lh, ver TextArea.css): nada a medir.
    if (supportsFieldSizing()) {
      el.style.height = "";
      return;
    }
    el.style.height = "auto";
    const cs = getComputedStyle(el);
    const lh = Number.parseFloat(cs.lineHeight) || 21;
    const pad = Number.parseFloat(cs.paddingTop) + Number.parseFloat(cs.paddingBottom);
    const limit = (expanded ? expandedRows : maxRows) * lh + pad;
    const floor = minRows * lh + pad;
    el.style.height = `${Math.min(Math.max(el.scrollHeight, floor), limit)}px`;
  });

  const shownCount = counter && maxLength !== undefined;
  const over = maxLength !== undefined && text.length > maxLength;
  const describedBy =
    [ariaDescribedBy, error || hint ? msgId : null, shownCount ? countId : null].filter(Boolean).join(" ") || undefined;

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setInnerValue(e.target.value);
    onChange?.(e);
  };
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (onSubmitShortcut && (e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      onSubmitShortcut(e.currentTarget.value);
    }
    onKeyDown?.(e);
  };
  const toggleExpanded = () => {
    const next = !expanded;
    if (expandedProp === undefined) setInnerExpanded(next);
    onExpandedChange?.(next);
  };

  return (
    <div data-slot="text-area" className={cx("sn-field", "sn-textarea", error && "sn-field--error", className)}>
      <label htmlFor={id} className={hideLabel ? "sn-visually-hidden" : "sn-field__label"}>
        {label}
        {optional && <span className="sn-textarea__optional">{messages.optional}</span>}
      </label>
      <div className="sn-textarea__box">
        <textarea
          {...rest}
          style={
            {
              ...styleProp,
              "--sn-ta-min": minRows,
              "--sn-ta-max": expanded ? expandedRows : maxRows,
            } as CSSProperties
          }
          ref={ref}
          id={id}
          rows={rows ?? minRows}
          value={value}
          defaultValue={value === undefined ? defaultValue : undefined}
          maxLength={maxLength}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          aria-invalid={ariaInvalid ?? (error ? true : undefined)}
          aria-describedby={describedBy}
          aria-keyshortcuts={onSubmitShortcut ? "Control+Enter" : undefined}
          className={cx(
            "sn-field__control",
            "sn-textarea__control",
            expandable && "sn-textarea__control--expandable",
            controlClassName,
          )}
        />
        {expandable && (
          <button
            type="button"
            className="sn-textarea__expand"
            aria-label={expanded ? messages.lessRoom : messages.moreRoom}
            aria-pressed={expanded}
            aria-controls={id}
            onClick={toggleExpanded}
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              {expanded ? (
                <path d="M21 15v6h-6M3 9V3h6M21 3l-7 7M3 21l7-7" />
              ) : (
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
              )}
            </svg>
          </button>
        )}
      </div>
      {(error || hint || shownCount) && (
        <div className="sn-textarea__foot">
          {(error || hint) && (
            <p id={msgId} className="sn-field__msg">
              {error ?? hint}
            </p>
          )}
          {shownCount && (
            <span id={countId} className={cx("sn-textarea__count", over && "sn-textarea__count--over")}>
              {new Intl.NumberFormat(locale).format(text.length)}/{new Intl.NumberFormat(locale).format(maxLength)}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
