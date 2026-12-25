import { type HTMLAttributes, type KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./InlineEdit.css";

export interface InlineEditProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  /** Texto mostrado em modo de leitura. */
  value: string;
  /** Recebe o texto aparado ao salvar. Pode ser assíncrono: enquanto resolve, os controles ficam ocupados. */
  onSave: (value: string) => void | Promise<void>;
  /** Nome acessível do campo editável, ex.: "Nome do projeto". */
  label: string;
  /** Texto mostrado quando o valor está vazio. Padrão `—`. */
  emptyText?: string;
  /** Dica dentro do campo em edição. */
  placeholder?: string;
  /** Impede abrir a edição. */
  disabled?: boolean;
  /** Não deixa salvar vazio. Padrão `false`. */
  required?: boolean;
  /** Validação extra antes de chamar `onSave`. Retorne a mensagem de erro ou `undefined`. */
  validate?: (value: string) => string | undefined;
  /** Limite de caracteres do campo. */
  maxLength?: number;
  /** Rótulo do botão de salvar. Padrão vem do provider. */
  saveLabel?: string;
  /** Rótulo do botão de cancelar. Padrão vem do provider. */
  cancelLabel?: string;
  /** Recebe o erro quando `onSave` rejeita ou lança. */
  onError?: (error: unknown) => void;
  className?: string;
}

/** O campo desligado durante o salvamento solta o foco no `body`; outro elemento focado é escolha da pessoa. */
const lostFocus = (root: HTMLElement | null) =>
  !document.activeElement || document.activeElement === document.body || !!root?.contains(document.activeElement);

/**
 * Edição no lugar: o valor aparece como texto com um botão de lápis e vira campo ao clicar.
 * Enter ou "Salvar" confirma, Esc ou "Cancelar" volta sem alterar; falha assíncrona mantém a edição aberta.
 */
export function InlineEdit({
  value,
  onSave,
  label,
  emptyText = "—",
  placeholder,
  disabled = false,
  required = false,
  validate,
  maxLength,
  saveLabel,
  cancelLabel,
  onError,
  className,
  ...rest
}: InlineEditProps) {
  const { messages } = useSonido();
  const errorId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const editButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef(false);
  const failed = useRef(false);
  const mounted = useRef(true);
  const savingRef = useRef(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    } else if (returnFocus.current) {
      returnFocus.current = false;
      editButtonRef.current?.focus();
    }
  }, [editing]);

  useEffect(() => {
    if (saving || !failed.current) return;
    failed.current = false;
    if (lostFocus(rootRef.current)) inputRef.current?.focus();
  }, [saving]);

  const start = () => {
    if (disabled || savingRef.current) return;
    setDraft(value);
    setError(null);
    setEditing(true);
  };

  const cancel = () => {
    if (savingRef.current) return;
    returnFocus.current = true;
    setError(null);
    setEditing(false);
  };

  const commit = async () => {
    if (disabled || savingRef.current) return;
    const next = draft.trim();
    const problem = required && next === "" ? messages.requiredField(label) : validate?.(next);
    if (problem) {
      setError(problem);
      inputRef.current?.focus();
      return;
    }
    savingRef.current = true;
    setSaving(true);
    setError(null);
    try {
      await onSave(next);
      if (!mounted.current) return;
      returnFocus.current = lostFocus(rootRef.current);
      setDraft(next);
      setEditing(false);
    } catch (err) {
      onError?.(err);
      if (!mounted.current) return;
      failed.current = true;
      setError(err instanceof Error && err.message ? err.message : messages.editFailed);
    } finally {
      savingRef.current = false;
      if (mounted.current) setSaving(false);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // Enter e Esc que fecham a composição de um acento ou ideograma são do teclado, não do campo.
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Enter") {
      event.preventDefault();
      void commit();
    } else if (event.key === "Escape") {
      event.preventDefault();
      cancel();
    }
  };

  const shown = value.trim() === "" ? emptyText : value;
  const empty = value.trim() === "";

  return (
    <div
      ref={rootRef}
      data-slot="inline-edit"
      data-editing={editing || undefined}
      data-disabled={disabled || undefined}
      {...rest}
      className={cx("sn-inline-edit", editing && "sn-inline-edit--editing", className)}
    >
      {editing ? (
        <div className="sn-inline-edit__editor">
          <div className="sn-inline-edit__row">
            <input
              ref={inputRef}
              className="sn-inline-edit__input"
              aria-label={label}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
              value={draft}
              placeholder={placeholder}
              maxLength={maxLength}
              disabled={saving || disabled}
              onChange={(event) => {
                setDraft(event.target.value);
                if (error) setError(null);
              }}
              onKeyDown={onKeyDown}
            />
            <div className="sn-inline-edit__actions">
              <Button
                size="sm"
                variant="primary"
                loading={saving}
                aria-label={saveLabel ?? messages.save}
                onClick={() => void commit()}
              >
                {saveLabel ?? messages.save}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                disabled={saving}
                aria-label={cancelLabel ?? messages.cancel}
                onClick={cancel}
              >
                {cancelLabel ?? messages.cancel}
              </Button>
            </div>
          </div>
          {maxLength !== undefined && (
            <span className="sn-inline-edit__count" aria-hidden>
              {draft.length}/{maxLength}
            </span>
          )}
          {error && (
            <p id={errorId} role="alert" className="sn-inline-edit__error">
              {error}
            </p>
          )}
        </div>
      ) : (
        <div className="sn-inline-edit__view">
          <span className="sn-inline-edit__value" data-empty={empty || undefined}>
            {shown}
          </span>
          <button
            ref={editButtonRef}
            type="button"
            className="sn-inline-edit__edit"
            aria-label={messages.editField(label)}
            title={messages.edit}
            disabled={disabled}
            onClick={start}
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3Z" />
              <path d="m13.5 6.5 3 3" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
