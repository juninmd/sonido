import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import "./JsonViewer.css";

export interface JsonViewerProps extends HTMLAttributes<HTMLDivElement> {
  value: unknown;
  /** Nome acessível, ex.: "Resposta da API". */
  label: string;
  /** Até que profundidade começa aberto. */
  openDepth?: number;
}

function Node({ name, value, depth, openDepth }: { name?: string; value: unknown; depth: number; openDepth: number }) {
  const key = name === undefined ? null : <span className="sn-json__key">{name}: </span>;
  if (value === null || typeof value !== "object") {
    const kind = value === null ? "null" : typeof value;
    return (
      <div className="sn-json__leaf">
        {key}
        <span className={`sn-json__value sn-json__value--${kind}`}>{JSON.stringify(value) ?? "undefined"}</span>
      </div>
    );
  }
  const entries = Object.entries(value);
  const [open, close] = Array.isArray(value) ? ["[", "]"] : ["{", "}"];
  return (
    <details className="sn-json__node" open={depth < openDepth}>
      <summary>
        {key}
        {open}
        <span className="sn-json__count">{entries.length}</span>
        {close}
      </summary>
      <div className="sn-json__children">
        {entries.map(([k, v]) => (
          <Node key={k} name={k} value={v} depth={depth + 1} openDepth={openDepth} />
        ))}
      </div>
    </details>
  );
}

/** Árvore recolhível de um JSON, com `<details>` nativo: teclado e leitor de tela de graça. */
export function JsonViewer({ value, label, openDepth = 2, className, ...rest }: JsonViewerProps) {
  return (
    <div data-slot="json-viewer" role="group" aria-label={label} className={cx("sn-json", className)} {...rest}>
      <Node value={value} depth={0} openDepth={openDepth} />
    </div>
  );
}
