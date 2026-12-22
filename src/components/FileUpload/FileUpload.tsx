import { type HTMLAttributes, type ReactNode, useId, useRef, useState } from "react";
import { acceptsFile } from "../../utils/accept";
import { cx } from "../../utils/cx";
import { formatBytes } from "../../utils/format";
import { useSonido } from "../SonidoProvider";
import "./FileUpload.css";

export interface FileUploadProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "className"> {
  label: string;
  /** Arquivos escolhidos (controlado). */
  files: File[];
  onChange: (files: File[]) => void;
  /** Igual ao `accept` do input: "image/*,.pdf". Também vale para arquivos soltos na área. */
  accept?: string;
  multiple?: boolean;
  /** Tamanho máximo por arquivo, em bytes. Os maiores são recusados com aviso. */
  maxSize?: number;
  hint?: ReactNode;
  /** Erro de validação externo: marca `aria-invalid` e entra em `aria-describedby`. */
  error?: string;
  disabled?: boolean;
  className?: string;
}

/** Área de soltar arquivos sobre um `<input type="file">` nativo: teclado, leitor de tela e celular funcionam. */
export function FileUpload({
  label,
  files,
  onChange,
  accept,
  multiple = true,
  maxSize,
  hint,
  error,
  disabled,
  className,
  ...rest
}: FileUploadProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const { locale, messages } = useSonido();
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [rejected, setRejected] = useState<string[]>([]);

  const add = (list: FileList | null) => {
    if (!list) return;
    // O `accept` do input só filtra a janela de escolha; o que é solto na área chega sem filtro.
    const rules = accept?.split(",").filter((r) => r.trim()) ?? [];
    const problem = (f: File) => {
      if (rules.length && !acceptsFile(f, rules)) return messages.fileTypeNotAllowed(f.name);
      return maxSize && f.size > maxSize ? messages.fileTooLarge(f.name, formatBytes(maxSize, locale)) : null;
    };
    const incoming = [...list];
    const ok = incoming.filter((f) => !problem(f));
    setRejected(incoming.map(problem).filter((p) => p !== null));
    // Ignora arquivos idênticos (mesmo nome, tamanho e data) já presentes ou repetidos no mesmo lote: a chave da lista depende disso.
    const same = (a: File, b: File) => a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;
    const fresh = ok.filter((f, i) => !files.some((g) => same(f, g)) && ok.findIndex((g) => same(f, g)) === i);
    // Modo simples: sem arquivo aceito, mantém o atual em vez de apagá-lo.
    if (!multiple && ok.length === 0) return;
    onChange(multiple ? [...files, ...fresh] : ok.slice(0, 1));
  };

  return (
    <div data-slot="file-upload" {...rest} className={cx("sn-upload", className)}>
      <label
        htmlFor={id}
        className={cx("sn-upload__zone", over && "is-over", disabled && "is-disabled")}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          if (!disabled) add(e.dataTransfer.files);
        }}
      >
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden className="sn-upload__icon">
          <path
            d="M12 16V4m0 0-4.5 4.5M12 4l4.5 4.5M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span id={labelId} className="sn-upload__label">
          {label}
        </span>
        <span className="sn-upload__hint">
          {messages.dropFiles} {messages.browseFiles}
        </span>
        {hint && (
          <span id={hintId} className="sn-upload__hint">
            {hint}
          </span>
        )}
        <input
          ref={input}
          id={id}
          type="file"
          className="sn-visually-hidden"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-labelledby={labelId}
          aria-describedby={[hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined}
          onChange={(e) => {
            add(e.target.files);
            e.target.value = "";
          }}
        />
      </label>
      {error && (
        <p id={errorId} className="sn-upload__error">
          {error}
        </p>
      )}
      {rejected.length > 0 && (
        <p className="sn-upload__error" role="alert">
          {rejected.join(" · ")}
        </p>
      )}
      {files.length > 0 && (
        <ul className="sn-upload__list">
          {files.map((f, i) => (
            <li key={`${f.name}-${f.size}-${f.lastModified}`} className="sn-upload__file">
              <span className="sn-upload__name">{f.name}</span>
              <span className="sn-upload__size">{formatBytes(f.size, locale)}</span>
              <button
                type="button"
                className="sn-upload__remove"
                aria-label={messages.removeFile(f.name)}
                onClick={() => {
                  onChange(files.filter((_, j) => j !== i));
                  input.current?.focus();
                }}
              >
                <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden>
                  <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
