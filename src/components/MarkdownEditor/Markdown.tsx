import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./MarkdownEditor.css";

export interface MarkdownProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Texto em Markdown (títulos, negrito, itálico, código, links, listas e citação). */
  source: string;
}

/** Só endereços que não executam nada: web, e-mail, âncora e caminho relativo. */
const safeHref = (href: string) => (/^(https?:\/\/|mailto:|#|\/(?!\/))/i.test(href) ? href : undefined);

const INLINE =
  /(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*]+\*|(?<![\p{L}\p{N}])_[^_]+_(?![\p{L}\p{N}]))|\[([^\]]+)\]\(([^)\s]+)\)/gu;

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const [all, code, bold, italic, label, href] = m;
    out.push(text.slice(last, m.index));
    const key = m.index;
    if (code) out.push(<code key={key}>{code.slice(1, -1)}</code>);
    else if (bold) out.push(<strong key={key}>{inline(bold.slice(2, -2))}</strong>);
    else if (italic) out.push(<em key={key}>{inline(italic.slice(1, -1))}</em>);
    else {
      const url = safeHref(href as string);
      out.push(
        url ? (
          <a key={key} href={url} rel="noreferrer">
            {label}
          </a>
        ) : (
          label
        ),
      );
    }
    last = m.index + all.length;
  }
  out.push(text.slice(last));
  return out;
}

const MARK = { ul: /^\s*[-*]\s+/, ol: /^\s*\d+[.)]\s+/, quote: /^>\s?/ };
const isStart = (l: string) => /^(#{1,3}\s|```)/.test(l) || MARK.ul.test(l) || MARK.ol.test(l) || MARK.quote.test(l);

function blocks(source: string): ReactNode[] {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const out: ReactNode[] = [];
  let i = 0;
  const take = (test: (line: string) => boolean) => {
    const group: string[] = [];
    while (i < lines.length && test(lines[i] as string)) group.push(lines[i++] as string);
    return group;
  };
  while (i < lines.length) {
    const line = lines[i] as string;
    const key = i;
    const heading = /^(#{1,3})\s+(.*)/.exec(line);
    if (!line.trim()) i++;
    else if (line.startsWith("```")) {
      i++;
      const code = take((l) => !l.startsWith("```"));
      i++;
      out.push(
        <pre key={key}>
          <code>{code.join("\n")}</code>
        </pre>,
      );
    } else if (heading) {
      // Começa em h3: o texto do usuário não disputa com o título da página.
      const Tag = `h${(heading[1] as string).length + 2}` as "h3" | "h4" | "h5";
      out.push(<Tag key={key}>{inline(heading[2] as string)}</Tag>);
      i++;
    } else if (MARK.ul.test(line) || MARK.ol.test(line)) {
      const kind = MARK.ul.test(line) ? "ul" : "ol";
      const Tag = kind;
      const items = take((l) => MARK[kind].test(l));
      out.push(
        <Tag key={key}>
          {items.map((l, j) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: itens de texto, sem identidade própria
            <li key={j}>{inline(l.replace(MARK[kind], ""))}</li>
          ))}
        </Tag>,
      );
    } else if (MARK.quote.test(line)) {
      const quoted = take((l) => MARK.quote.test(l));
      out.push(<blockquote key={key}>{inline(quoted.map((l) => l.replace(MARK.quote, "")).join(" "))}</blockquote>);
    } else {
      // A primeira linha sempre entra: "#sem espaço" é parágrafo e não pode travar o laço.
      i++;
      const rest = take((l) => l.trim() !== "" && !isStart(l));
      out.push(<p key={key}>{inline([line, ...rest].join(" "))}</p>);
    }
  }
  return out;
}

/** Mostra Markdown como elementos React: nada de HTML cru, então texto de terceiros não injeta script. */
export function Markdown({ source, className, ...rest }: MarkdownProps) {
  return (
    <div data-slot="markdown" className={cx("sn-markdown", className)} {...rest}>
      {blocks(source)}
    </div>
  );
}
