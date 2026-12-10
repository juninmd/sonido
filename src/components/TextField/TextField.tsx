import { type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes, useId } from "react";
import { cx } from "../../utils/cx";
import "./TextField.css";

interface Common {
  label: string;
  hint?: ReactNode;
  /** Mensagem de erro: marca `aria-invalid` e substitui a dica. */
  error?: string;
  /** Ícone à esquerda (só input). */
  icon?: ReactNode;
  /** Ícone à direita (só input), decorativo. Para botão, use `action` ao lado do campo. */
  iconEnd?: ReactNode;
  /** Versão compacta (32px) para uso em linha: tags, preços, contadores. */
  compact?: boolean;
  /** Esconde o rótulo visualmente; ele continua lido por leitores de tela. */
  hideLabel?: boolean;
}

export type TextFieldProps = Common &
  (
    | ({ multiline?: false } & InputHTMLAttributes<HTMLInputElement>)
    | ({ multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>)
  );

/** Campo de texto com rótulo, dica e erro ligados por `aria-describedby`. */
export function TextField(props: TextFieldProps) {
  const auto = useId();
  const {
    label,
    hint,
    error,
    icon,
    iconEnd,
    compact,
    hideLabel,
    className,
    id = auto,
    multiline,
    "aria-describedby": ariaDescribedBy,
    "aria-invalid": ariaInvalid,
    ...rest
  } = props as Common & {
    className?: string;
    id?: string;
    multiline?: boolean;
    "aria-describedby"?: string;
    "aria-invalid"?: boolean | "true" | "false" | "grammar" | "spelling";
  } & Record<string, unknown>;
  const msgId = `${id}-msg`;
  // Junta a descrição do consumidor com a mensagem do componente; o consumidor pode sobrescrever aria-invalid.
  const describedBy = [ariaDescribedBy, error || hint ? msgId : null].filter(Boolean).join(" ");
  // Dicas de teclado/preenchimento derivadas do `type` (WCAG 1.3.5): o consumidor vence
  // qualquer uma via rest, inclusive desligando com `undefined`.
  const type = !multiline && typeof rest.type === "string" ? rest.type : undefined;
  const HINTS = {
    email: { inputMode: "email", autoComplete: "email" },
    tel: { inputMode: "tel", autoComplete: "tel" },
    url: { inputMode: "url", autoComplete: "url" },
    search: { inputMode: "search", enterKeyHint: "search" },
    number: { inputMode: "decimal" },
  } as const;
  const hints = type ? HINTS[type as keyof typeof HINTS] : undefined;
  const shared = {
    id,
    "aria-invalid": ariaInvalid ?? (error ? true : undefined),
    "aria-describedby": describedBy || undefined,
    className: "sn-field__control",
    ...(hints ?? {}),
  };
  return (
    <div
      data-slot="text-field"
      className={cx("sn-field", compact && "sn-field--compact", error && "sn-field--error", className)}
    >
      <label htmlFor={id} className={hideLabel ? "sn-visually-hidden" : "sn-field__label"}>
        {label}
      </label>
      <div className="sn-field__box">
        {icon && !multiline && (
          <span className="sn-field__icon" aria-hidden>
            {icon}
          </span>
        )}
        {multiline ? <textarea rows={3} {...shared} {...rest} /> : <input {...shared} {...rest} />}
        {iconEnd && !multiline && (
          <span className="sn-field__icon sn-field__icon--end" aria-hidden>
            {iconEnd}
          </span>
        )}
      </div>
      {(error || hint) && (
        <p id={msgId} className="sn-field__msg">
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
