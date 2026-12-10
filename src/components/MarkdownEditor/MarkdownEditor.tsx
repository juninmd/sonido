import { type HTMLAttributes, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import { Markdown } from "./Markdown";
import "./MarkdownEditor.css";

export interface MarkdownEditorProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Nome do campo. */
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Linhas visíveis. */
  rows?: number;
  placeholder?: string;
}

export type MarkdownAction = "bold" | "italic" | "heading" | "list" | "link" | "code";

const GLYPH: Record<MarkdownAction, string> = {
  bold: "N",
  italic: "I",
  heading: "T",
  list: "•",
  link: "↗",
  code: "<>",
};
const WRAP: Partial<Record<MarkdownAction, [string, string]>> = {
  bold: ["**", "**"],
  italic: ["_", "_"],
  code: ["`", "`"],
  link: ["[", "](https://)"],
};
const PREFIX: Partial<Record<MarkdownAction, string>> = { heading: "## ", list: "- " };

/** Aplica a formatação na seleção e devolve o texto novo e onde a seleção deve ficar. */
export function applyMarkdown(
  text: string,
  start: number,
  end: number,
  action: MarkdownAction,
): [string, number, number] {
  const wrap = WRAP[action];
  if (wrap) {
    const [open, close] = wrap;
    const next = text.slice(0, start) + open + text.slice(start, end) + close + text.slice(end);
    return [next, start + open.length, end + open.length];
  }
  const prefix = PREFIX[action] ?? "";
  const from = start === 0 ? 0 : text.lastIndexOf("\n", start - 1) + 1;
  const lines = text.slice(from, end).split("\n");
  const next = text.slice(0, from) + lines.map((l) => prefix + l).join("\n") + text.slice(end);
  return [next, start + prefix.length, end + prefix.length * lines.length];
}

/** Editor de texto com formatação em Markdown: barra de ferramentas, atalhos Ctrl+B e Ctrl+I e prévia. */
export function MarkdownEditor({
  label,
  value,
  defaultValue = "",
  onChange,
  rows = 8,
  placeholder,
  className,
  ...rest
}: MarkdownEditorProps) {
  const { messages } = useSonido();
  const id = useId();
  const [inner, setInner] = useState(defaultValue);
  const [preview, setPreview] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const text = value ?? inner;

  const update = (next: string) => {
    setInner(next);
    onChange?.(next);
  };
  const run = (action: MarkdownAction) => {
    const el = area.current;
    if (!el) return;
    const [next, start, end] = applyMarkdown(text, el.selectionStart, el.selectionEnd, action);
    update(next);
    // A seleção só pode voltar depois que o React escrever o texto novo.
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start, end);
    });
  };

  return (
    <div data-slot="markdown-editor" className={cx("sn-mdedit", className)} {...rest}>
      <label htmlFor={id} className="sn-mdedit__label">
        {label}
      </label>
      <div className="sn-mdedit__box">
        <div className="sn-mdedit__bar">
          {(Object.keys(GLYPH) as MarkdownAction[]).map((action) => (
            <button
              key={action}
              type="button"
              className={`sn-mdedit__tool sn-mdedit__tool--${action}`}
              title={messages.formats[action]}
              disabled={preview}
              onClick={() => run(action)}
            >
              <span aria-hidden="true">{GLYPH[action]}</span>
              <span className="sn-visually-hidden">{messages.formats[action]}</span>
            </button>
          ))}
          <button
            type="button"
            className="sn-mdedit__tool sn-mdedit__preview"
            aria-pressed={preview}
            onClick={() => setPreview((p) => !p)}
          >
            {messages.preview}
          </button>
        </div>
        {preview && <Markdown source={text} className="sn-mdedit__view" />}
        <textarea
          ref={area}
          id={id}
          className="sn-mdedit__control"
          hidden={preview}
          rows={rows}
          value={text}
          placeholder={placeholder}
          onChange={(e) => update(e.target.value)}
          onKeyDown={(e) => {
            if (!(e.ctrlKey || e.metaKey)) return;
            const action = e.key === "b" ? "bold" : e.key === "i" ? "italic" : null;
            if (!action) return;
            e.preventDefault();
            run(action);
          }}
        />
      </div>
    </div>
  );
}
