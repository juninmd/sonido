import { type FormHTMLAttributes, type ReactNode, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./PromptInput.css";

export interface PromptInputProps extends Omit<FormHTMLAttributes<HTMLFormElement>, "onSubmit" | "onChange"> {
  /** Nome acessível do campo. */
  label: string;
  /** Texto controlado. */
  value?: string;
  onChange?: (value: string) => void;
  /** Envio por Enter ou pelo botão. O campo e os anexos são limpos em seguida. */
  onSubmit: (text: string, files: File[]) => void;
  /** Resposta em andamento: o botão de enviar vira parar. */
  busy?: boolean;
  /** Chamado pelo botão de parar. */
  onStop?: () => void;
  placeholder?: string;
  /** Tipos aceitos no anexo. Sem isto o botão de anexar não aparece. */
  accept?: string;
  /** Controles extras na barra de baixo (modelo, modo, voz). */
  tools?: ReactNode;
  disabled?: boolean;
}

const ICON = {
  viewBox: "0 0 24 24",
  width: 18,
  height: 18,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/**
 * Compositor de mensagem para assistente: cresce com o texto, Enter envia, Shift+Enter quebra linha,
 * aceita anexos e troca o enviar por parar enquanto a resposta chega.
 */
export function PromptInput({
  label,
  value,
  onChange,
  onSubmit,
  busy = false,
  onStop,
  placeholder,
  accept,
  tools,
  disabled,
  className,
  ...rest
}: PromptInputProps) {
  const { messages } = useSonido();
  const id = useId();
  const [inner, setInner] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const picker = useRef<HTMLInputElement>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  const text = value ?? inner;
  const canSend = !disabled && !busy && (text.trim().length > 0 || files.length > 0);

  const update = (next: string) => {
    setInner(next);
    onChange?.(next);
  };
  const send = () => {
    if (!canSend) return;
    onSubmit(text.trim(), files);
    update("");
    setFiles([]);
    area.current?.focus();
  };

  return (
    <form
      data-slot="prompt-input"
      className={cx("sn-prompt", className)}
      onSubmit={(e) => {
        e.preventDefault();
        send();
      }}
      {...rest}
    >
      {files.length > 0 && (
        <ul className="sn-prompt__files">
          {files.map((file, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: dois arquivos podem ter o mesmo nome
            <li key={`${file.name}-${i}`} className="sn-prompt__file">
              <span className="sn-prompt__name">{file.name}</span>
              <button
                type="button"
                className="sn-prompt__remove"
                aria-label={messages.removeFile(file.name)}
                onClick={() => setFiles(files.filter((_, j) => j !== i))}
              >
                <svg {...ICON} width={14} height={14} aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
      <label htmlFor={id} className="sn-visually-hidden">
        {label}
      </label>
      <textarea
        ref={area}
        id={id}
        rows={1}
        className="sn-prompt__control"
        value={text}
        placeholder={placeholder ?? label}
        disabled={disabled}
        onChange={(e) => update(e.target.value)}
        onKeyDown={(e) => {
          // `isComposing`: Enter que confirma acento ou ideograma não envia.
          if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
          e.preventDefault();
          send();
        }}
      />
      <div className="sn-prompt__bar">
        {accept !== undefined && (
          <>
            <input
              ref={picker}
              type="file"
              multiple
              hidden
              accept={accept}
              onChange={(e) => {
                setFiles([...files, ...Array.from(e.target.files ?? [])]);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              className="sn-prompt__button"
              aria-label={messages.attachFile}
              disabled={disabled}
              onClick={() => picker.current?.click()}
            >
              <svg {...ICON} aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </>
        )}
        <div className="sn-prompt__tools">{tools}</div>
        {busy && onStop ? (
          <button
            key="stop"
            type="button"
            className="sn-prompt__button sn-prompt__button--send"
            aria-label={messages.stopResponse}
            onClick={(e) => {
              e.preventDefault();
              onStop();
            }}
          >
            <svg {...ICON} fill="currentColor" aria-hidden="true">
              <path d="M7 7h10v10H7z" />
            </svg>
          </button>
        ) : (
          <button
            key="send"
            type="submit"
            className="sn-prompt__button sn-prompt__button--send"
            aria-label={messages.sendMessage}
            disabled={!canSend}
          >
            <svg {...ICON} aria-hidden="true">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
        )}
      </div>
    </form>
  );
}
