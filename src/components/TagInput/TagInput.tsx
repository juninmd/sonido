import {
  type ClipboardEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import { arrowKey } from "../../utils/direction";
import { useSonido } from "../SonidoProvider";
import "../TextField/TextField.css";
import "./TagInput.css";
import { TagChip } from "./TagChip";
import { TagFoot } from "./TagFoot";
import { chipFocus, type FocusTarget, tagDelimiter } from "./tagKeys";

export interface TagInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange" | "size"> {
  /** Rótulo do campo, ligado ao input. */
  label?: string;
  /** Esconde o rótulo visualmente. */
  hideLabel?: boolean;
  /** Mostra "Opcional" ao lado do rótulo. */
  optional?: boolean;
  /** Texto de apoio abaixo do campo; o erro toma o lugar dele. */
  hint?: ReactNode;
  /** Erro vindo de fora: marca o campo e mostra a mensagem. */
  error?: string;
  /** Os chips. Presente torna o campo controlado. */
  value?: string[];
  /** Chips iniciais quando não controlado. */
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  /** Confere um valor antes de virar chip: `true` aceita, string mostra erro e mantém o texto no campo. */
  validate?: (tag: string) => true | string;
  /** Limpa o valor antes de validar, ex.: `t => t.trim().toLowerCase()`. Padrão: só trim. */
  normalize?: (tag: string) => string;
  /** Também quebra em espaços (e-mails, palavras soltas). Errado para rótulos com espaço. */
  splitOnSpace?: boolean;
  /** Máximo de chips; mostra "3/10" abaixo do campo. */
  max?: number;
  /** Círculo com a inicial em cada chip, para valores que são pessoas. */
  avatar?: boolean;
  /** Envia os chips com um formulário, um input escondido por chip. */
  name?: string;
}

/** Vários valores num campo só, como chips: cola lista inteira, valida cada um e edita com o teclado. */
export function TagInput({
  label,
  hideLabel = false,
  optional = false,
  hint,
  error: errorProp,
  value,
  defaultValue = [],
  onChange,
  validate,
  normalize = (t) => t.trim(),
  splitOnSpace = false,
  max,
  avatar = false,
  name,
  id: idProp,
  placeholder,
  disabled = false,
  className,
  onKeyDown,
  onPaste,
  onBlur,
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...rest
}: TagInputProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const msgId = `${id}-msg`;
  const countId = `${id}-count`;
  const { messages } = useSonido();

  const controlled = value !== undefined;
  const [inner, setInner] = useState<string[]>(defaultValue);
  const tags = controlled ? value : inner;
  const [text, setText] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);
  const [marked, setMarked] = useState(-1);
  const [dup, setDup] = useState<string | null>(null);
  const [announce, setAnnounce] = useState("");
  const [focusTarget, setFocusTarget] = useState<FocusTarget>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const removeRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dupTimer = useRef<number | undefined>(undefined);

  const error = errorProp ?? localError ?? undefined;

  useEffect(() => {
    if (!focusTarget) return;
    if (focusTarget.kind === "input") inputRef.current?.focus();
    else removeRefs.current[focusTarget.index]?.focus();
    setFocusTarget(null);
  }, [focusTarget]);

  useEffect(() => () => window.clearTimeout(dupTimer.current), []);

  const setTags = (next: string[]) => {
    if (!controlled) setInner(next);
    onChange?.(next);
  };

  const flashDup = (tag: string) => {
    setDup(tag);
    setAnnounce(messages.tagDuplicate(tag));
    window.clearTimeout(dupTimer.current);
    dupTimer.current = window.setTimeout(() => setDup(null), 700);
  };

  /** Tenta virar chip; devolve o erro para colagens mostrarem o primeiro problema. */
  const tryAdd = (raw: string, current: string[]): { next: string[]; error: string | null } => {
    const tag = normalize(raw);
    if (!tag) return { next: current, error: null };
    if (current.includes(tag)) {
      flashDup(tag);
      return { next: current, error: messages.tagDuplicate(tag) };
    }
    if (max !== undefined && current.length >= max) {
      const msg = messages.tagMaxReached(max);
      setLocalError(msg);
      setAnnounce(msg);
      return { next: current, error: msg };
    }
    const check = validate?.(tag);
    if (check && check !== true) {
      setLocalError(check);
      return { next: current, error: check };
    }
    return { next: [...current, tag], error: null };
  };

  const commitText = () => {
    if (!text.trim()) return;
    if (addAll([text]).refused.length === 0) {
      setText("");
      setLocalError(null);
    }
    // Com erro, o texto fica no campo para a pessoa corrigir.
  };

  const removeAt = (index: number) => {
    const removed = tags[index];
    if (removed === undefined) return;
    setTags(tags.filter((_, i) => i !== index));
    setMarked(-1);
    setDup((d) => (d === removed ? null : d));
    setAnnounce(messages.tagRemoved(removed));
  };

  /** Junta vários de uma vez; devolve se algum entrou e os que ficaram de fora. */
  const addAll = (parts: string[]) => {
    let current = tags;
    const refused: string[] = [];
    for (const part of parts) {
      const { next, error: err } = tryAdd(part, current);
      if (err) refused.push(part);
      current = next;
    }
    const added = current.length !== tags.length;
    if (added) {
      setTags(current);
      setMarked(-1);
      setAnnounce(messages.tagAdded(current[current.length - 1] ?? ""));
    }
    return { added, refused };
  };

  /** Teclado de celular não avisa a tecla (`key` vem "Unidentified"): o separador só aparece aqui, no texto. */
  const handleText = (raw: string) => {
    setLocalError(null);
    setMarked(-1);
    const parts = raw.split(tagDelimiter(splitOnSpace));
    const rest = parts.pop() ?? "";
    setText([...addAll(parts).refused, rest].filter(Boolean).join(" "));
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    onPaste?.(e);
    if (disabled || e.defaultPrevented) return;
    const raw = e.clipboardData.getData("text");
    const parts = raw.split(tagDelimiter(splitOnSpace)).filter((p) => normalize(p));
    const hasDelimiter = /[,\n\r;]/.test(raw) || (splitOnSpace && /\s/.test(raw.trim()));
    if (!hasDelimiter || parts.length === 0) return;
    e.preventDefault();
    // Como ao digitar: o que foi recusado fica no campo, com o erro, para a pessoa corrigir.
    setText(
      addAll(parts)
        .refused.map((p) => p.trim())
        .join(" "),
    );
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (disabled || e.defaultPrevented) return;
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      commitText();
    } else if (e.key === " " && splitOnSpace && text.trim()) {
      e.preventDefault();
      commitText();
    } else if (e.key === "Tab") {
      if (text.trim()) commitText();
    } else if (e.key === "Backspace" && !text && tags.length > 0) {
      e.preventDefault();
      if (marked === tags.length - 1) removeAt(tags.length - 1);
      else setMarked(tags.length - 1);
    } else if (
      arrowKey(e.key, e.currentTarget) === "ArrowLeft" &&
      tags.length > 0 &&
      (e.currentTarget.selectionStart ?? 0) === 0
    ) {
      e.preventDefault();
      setFocusTarget({ kind: "chip", index: tags.length - 1 });
    } else if (e.key === "Escape" && text) {
      e.preventDefault();
      setText("");
      setLocalError(null);
    }
  };

  const chipKeyDown = (index: number) => (e: KeyboardEvent<HTMLButtonElement>) => {
    const target = chipFocus(arrowKey(e.key, e.currentTarget), index, tags.length);
    if (target) {
      e.preventDefault();
      setFocusTarget(target);
    } else if (e.key === "Backspace" || e.key === "Delete") {
      e.preventDefault();
      removeAt(index);
      setFocusTarget(index > 0 ? { kind: "chip", index: index - 1 } : { kind: "input" });
    }
  };

  const describedBy =
    [ariaDescribedBy, error || hint ? msgId : null, max !== undefined ? countId : null].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div data-slot="tag-input" className={cx("sn-field", "sn-taginput", error && "sn-field--error", className)}>
      {label && (
        <label htmlFor={id} className={hideLabel ? "sn-visually-hidden" : "sn-field__label"}>
          {label}
          {optional && <span className="sn-taginput__optional">{messages.optional}</span>}
        </label>
      )}
      <div className={cx("sn-field__control", "sn-taginput__control", disabled && "sn-taginput__control--disabled")}>
        {tags.map((tag, i) => (
          <TagChip
            key={tag}
            tag={tag}
            marked={marked === i}
            dup={dup === tag}
            avatar={avatar}
            disabled={disabled}
            buttonRef={(el) => {
              removeRefs.current[i] = el;
            }}
            onRemove={() => {
              removeAt(i);
              setFocusTarget({ kind: "input" });
            }}
            onKeyDown={chipKeyDown(i)}
          />
        ))}
        <input
          {...rest}
          ref={inputRef}
          id={id}
          type="text"
          value={text}
          placeholder={placeholder ?? (tags.length > 0 ? messages.addMore : messages.addTag)}
          disabled={disabled}
          aria-label={ariaLabel ?? (label ? undefined : messages.tagsLabel)}
          aria-invalid={ariaInvalid ?? (error ? true : undefined)}
          aria-describedby={describedBy}
          className="sn-taginput__input"
          onChange={(e) => handleText(e.target.value)}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          onBlur={(e) => {
            if (e.target.value.trim() && !disabled) commitText();
            onBlur?.(e);
          }}
        />
      </div>
      {name && tags.map((tag) => <input key={tag} type="hidden" name={name} value={tag} disabled={disabled} />)}
      <TagFoot msgId={msgId} countId={countId} message={error ?? hint} count={tags.length} max={max} />
      <span className="sn-visually-hidden" role="status">
        {announce}
      </span>
    </div>
  );
}
