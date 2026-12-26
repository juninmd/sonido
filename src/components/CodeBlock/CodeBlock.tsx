import { type CSSProperties, type HTMLAttributes, useLayoutEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useCopy } from "../../utils/useCopy";
import { useSonido } from "../SonidoProvider";
import "./CodeBlock.css";

export interface CodeBlockProps extends Omit<HTMLAttributes<HTMLElement>, "children" | "onCopy"> {
  /** O código, copiado exatamente como veio. Uma quebra final não vira linha vazia. */
  code: string;
  /** Linguagem do colorizador: ts, tsx, js, jsx, json, bash, sh e python ganham cor; o resto fica puro. */
  language?: string;
  /** Nome do arquivo no cabeçalho. Sem ele, o cabeçalho mostra a linguagem. */
  filename?: string;
  /** Números de linha fixos enquanto o código rola para o lado. Linha destacada abaixo de 13px também é erro. */
  showLineNumbers?: boolean;
  /** Linhas marcadas, contadas desde 1. */
  highlightLines?: number[];
  /** Quebra linhas longas em vez de rolar para o lado. */
  wrap?: boolean;
  /** Altura máxima da área do código; depois disso ela rola por dentro. */
  maxHeight?: number | string;
  /** Botão de copiar no cabeçalho. Padrão `true`. */
  copyable?: boolean;
  /** Nome acessível do botão de copiar. Padrão: texto interno de copiar código. */
  copyLabel?: string;
  /** Chamado depois que o código foi copiado. */
  onCopy?: (code: string) => void;
}

type TokKind = "plain" | "keyword" | "string" | "number" | "comment" | "fn" | "key";

interface Tok {
  text: string;
  kind: TokKind;
}

interface ScanState {
  block: boolean;
}

function scanLine(rest: string, re: RegExp, classify: (m: RegExpExecArray) => TokKind): Tok[] {
  const toks: Tok[] = [];
  let last = 0;
  let m: RegExpExecArray | null = re.exec(rest);
  while (m) {
    if (m.index > last) toks.push({ text: rest.slice(last, m.index), kind: "plain" });
    toks.push({ text: m[0], kind: classify(m) });
    last = re.lastIndex;
    if (m[0] === "") re.lastIndex++;
    m = re.exec(rest);
  }
  if (last < rest.length) toks.push({ text: rest.slice(last), kind: "plain" });
  return toks;
}

/** Colorida uma linha de cada vez, guardando o estado de comentário de bloco entre linhas. */
function tokenizeLine(line: string, language: string, state: ScanState): Tok[] {
  const lang = language.toLowerCase();
  let rest = line;
  const head: Tok[] = [];

  if (state.block) {
    const end = rest.indexOf("*/");
    if (end === -1) return [{ text: line, kind: "comment" }];
    head.push({ text: rest.slice(0, end + 2), kind: "comment" });
    rest = rest.slice(end + 2);
    state.block = false;
    if (!rest) return head;
  }

  if (lang === "json") {
    return [
      ...head,
      ...scanLine(rest, /("(?:\\.|[^"\\])*")(\s*:)?|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false|null)\b/g, (m) =>
        m[1] ? (m[2] ? "key" : "string") : m[3] ? "number" : "keyword",
      ),
    ];
  }

  const isPy = lang === "python" || lang === "py";
  const isSh = lang === "bash" || lang === "sh" || lang === "shell";
  const isJs = ["ts", "tsx", "js", "jsx", "javascript", "typescript"].includes(lang) || lang === "";
  if (!isJs && !isPy && !isSh) return [{ text: line, kind: "plain" }];

  let toks: Tok[];
  if (isJs) {
    toks = scanLine(
      rest,
      /(\/\/.*$)|(\/\*.*?\*\/|\/\*)|("(?:\\.|[^"\\])*"?)|('(?:\\.|[^'\\])*'?)|(`(?:\\.|[^`\\])*`?)|\b([A-Za-z_$][\w$]*)(?=\s*\()|\b(import|from|export|const|let|var|function|return|if|else|for|while|new|class|extends|async|await|of|in|typeof|instanceof|try|catch|finally|throw|switch|case|break|continue|default|void|delete|yield|static|get|set|true|false|null|undefined|this)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g,
      (m) => {
        if (m[1] || m[2]) {
          if (m[2]) state.block = !m[2].includes("*/");
          return "comment";
        }
        if (m[3] || m[4] || m[5]) return "string";
        if (m[6]) return "fn";
        if (m[7]) return "keyword";
        return "number";
      },
    );
  } else if (isPy) {
    toks = scanLine(
      rest,
      /(#.*$)|("(?:\\.|[^"\\])*"?)|('(?:\\.|[^'\\])*'?)|(@?[A-Za-z_][\w]*)(?=\s*\()|\b(import|from|def|return|if|elif|else|for|while|class|with|as|try|except|finally|raise|lambda|pass|break|continue|in|is|not|and|or|True|False|None|global|nonlocal|yield|async|await)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g,
      (m) => (m[1] ? "comment" : m[2] || m[3] ? "string" : m[4] ? "fn" : m[5] ? "keyword" : "number"),
    );
  } else {
    toks = scanLine(
      rest,
      /(#.*$)|("(?:\\.|[^"\\])*"?)|('(?:\\.|[^'\\])*'?)|(\$\{?[A-Za-z_][\w]*\}?)|\b(export|cd|echo|if|then|elif|else|fi|for|in|do|done|while|case|esac|function|local|return|exit)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g,
      (m) => (m[1] ? "comment" : m[2] || m[3] ? "string" : m[4] ? "key" : m[5] ? "keyword" : "number"),
    );
  }
  return [...head, ...toks];
}

const LANGUAGE_NAMES: Record<string, string> = {
  ts: "TypeScript",
  tsx: "TSX",
  js: "JavaScript",
  jsx: "JSX",
  json: "JSON",
  bash: "Bash",
  sh: "Shell",
  python: "Python",
  py: "Python",
};

/** Bloco de código para ler e copiar: cabeçalho com nome, números, linhas marcadas e cor própria por linguagem. */
export function CodeBlock({
  code,
  language = "",
  filename,
  showLineNumbers = false,
  highlightLines,
  wrap = false,
  maxHeight,
  copyable = true,
  copyLabel,
  onCopy,
  className,
  style,
  ...rest
}: CodeBlockProps) {
  const { messages } = useSonido();
  const { state, copy } = useCopy();
  const scrollRef = useRef<HTMLDivElement>(null);
  // Começa focável para o HTML pré-hidratado (ex.: código dentro de <details> fechado ainda não medido).
  const [scrollable, setScrollable] = useState(true);

  const body = code.endsWith("\n") ? code.slice(0, -1) : code;
  const lines = body.split("\n");
  const scan: ScanState = { block: false };
  const tokenized = lines.map((line) => tokenizeLine(line, language, scan));

  // biome-ignore lint/correctness/useExhaustiveDependencies: remedir a cada mudança de conteúdo, altura ou numeração
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const measure = () => setScrollable(el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1);
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, [code, wrap, showLineNumbers]);

  const head = filename ?? (language ? (LANGUAGE_NAMES[language.toLowerCase()] ?? language) : undefined);
  const label = copyLabel ?? messages.copyCode;
  const copied = state === "copied";
  const announce = copied ? messages.copied : state === "failed" ? messages.copyFailed : "";

  return (
    <figure
      data-slot="code-block"
      dir="ltr"
      className={cx("sn-codeblock", wrap && "sn-codeblock--wrap", className)}
      style={style}
      {...rest}
    >
      {(head || copyable) && (
        <figcaption className="sn-codeblock__head">
          {head && (
            <span className="sn-codeblock__name" title={filename}>
              {head}
            </span>
          )}
          {copyable && (
            <button
              type="button"
              className="sn-codeblock__copy"
              aria-label={copied ? messages.copied : label}
              onClick={async () => {
                const ok = await copy(body);
                if (ok) onCopy?.(body);
              }}
            >
              {copied ? (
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
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              ) : (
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
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              )}
            </button>
          )}
        </figcaption>
      )}
      <div
        ref={scrollRef}
        className="sn-codeblock__scroll"
        tabIndex={scrollable ? 0 : undefined}
        style={{ maxHeight } as CSSProperties}
      >
        <pre className="sn-codeblock__pre">
          <code>
            {tokenized.map((toks, i) => (
              <span
                // biome-ignore lint/suspicious/noArrayIndexKey: linha de código tem posição fixa
                key={i}
                className={cx("sn-codeblock__line", highlightLines?.includes(i + 1) && "sn-codeblock__line--hl")}
              >
                {showLineNumbers && (
                  <span className="sn-codeblock__no" aria-hidden>
                    {i + 1}
                  </span>
                )}
                <span className="sn-codeblock__text">
                  {toks.map((tok, j) =>
                    tok.kind === "plain" ? (
                      // biome-ignore lint/suspicious/noArrayIndexKey: token dentro da linha, posição fixa
                      <span key={j}>{tok.text}</span>
                    ) : (
                      // biome-ignore lint/suspicious/noArrayIndexKey: token dentro da linha, posição fixa
                      <span key={j} className={`sn-codeblock__tok--${tok.kind}`}>
                        {tok.text}
                      </span>
                    ),
                  )}
                </span>
              </span>
            ))}
          </code>
        </pre>
      </div>
      <span className="sn-visually-hidden" role="status">
        {announce}
      </span>
    </figure>
  );
}
