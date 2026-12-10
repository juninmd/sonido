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

interface NodeProps {
  name?: string;
  value: unknown;
  depth: number;
  openDepth: number;
  /** Objetos acima deste, para cortar referência circular. */
  seen: unknown[];
}

function Node({ name, value: raw, depth, openDepth, seen }: NodeProps) {
  const toJSON = (raw as { toJSON?: () => unknown } | null)?.toJSON;
  const value = typeof toJSON === "function" ? toJSON.call(raw) : raw;
  const key = name === undefined ? null : <span className="sn-json__key">{name}: </span>;
  const circular = seen.includes(value);
  if (value === null || typeof value !== "object" || circular) {
    const kind = value === null ? "null" : typeof value;
    return (
      <div className="sn-json__leaf">
        {key}
        <span className={`sn-json__value sn-json__value--${kind}`}>
          {circular ? "[circular]" : typeof value === "bigint" ? `${value}n` : (JSON.stringify(value) ?? "undefined")}
        </span>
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
          <Node key={k} name={k} value={v} depth={depth + 1} openDepth={openDepth} seen={[...seen, value]} />
        ))}
      </div>
    </details>
  );
}

/** Árvore recolhível de um JSON, com `<details>` nativo: teclado e leitor de tela de graça. */
export function JsonViewer({ value, label, openDepth = 2, className, ...rest }: JsonViewerProps) {
  return (
    <div data-slot="json-viewer" role="group" aria-label={label} className={cx("sn-json", className)} {...rest}>
      <Node value={value} depth={0} openDepth={openDepth} seen={[]} />
    </div>
  );
}
