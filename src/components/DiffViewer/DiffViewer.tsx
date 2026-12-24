import { type HTMLAttributes, useMemo } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import { diffTotals, parseUnifiedDiff } from "./diff";
import "./DiffViewer.css";

export interface DiffViewerProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** Diff no formato unificado, com um ou vários arquivos. */
  diff: string;
  /** Nome acessível do bloco; padrão: texto do provider. */
  label?: string;
}

const GLYPH: Record<string, string> = { add: "+", del: "-", context: " ", meta: "\\" };

function withKeys<T>(items: T[], seed: (item: T) => string) {
  const counts = new Map<string, number>();
  return items.map((item) => {
    const base = seed(item);
    const n = counts.get(base) ?? 0;
    counts.set(base, n + 1);
    return { key: `${base}#${n}`, item };
  });
}

/**
 * Visualizador de diff unificado: separa arquivos, mostra cabeçalho, contagem de adições e remoções,
 * numeração antiga/nova e destaca linhas adicionadas e removidas com cores dos tokens do tema.
 */
export function DiffViewer({ diff, label, className, ...rest }: DiffViewerProps) {
  const { messages } = useSonido();
  const files = useMemo(() => parseUnifiedDiff(diff), [diff]);
  const totals = useMemo(() => diffTotals(files), [files]);

  const stats = (additions: number, deletions: number) => (
    <span className="sn-diff__stats">
      <span className="sn-diff__stat sn-diff__stat--add">
        <span aria-hidden>+{additions}</span>
        <span className="sn-visually-hidden">{messages.diff.additions(additions)}</span>
      </span>
      <span className="sn-diff__stat sn-diff__stat--del">
        <span aria-hidden>-{deletions}</span>
        <span className="sn-visually-hidden">{messages.diff.deletions(deletions)}</span>
      </span>
    </span>
  );

  return (
    <div
      data-slot="diff-viewer"
      role="group"
      aria-label={label ?? messages.diff.label}
      className={cx("sn-diff", className)}
      {...rest}
    >
      {files.length === 0 ? (
        <p className="sn-diff__empty">{messages.diff.empty}</p>
      ) : (
        <>
          {files.length > 1 && (
            <div className="sn-diff__summary">
              <span className="sn-diff__files">{messages.diff.files(totals.files)}</span>
              {stats(totals.additions, totals.deletions)}
            </div>
          )}
          {withKeys(files, (file) => `${file.path}:${file.oldPath ?? ""}:${file.newPath ?? ""}`).map(
            ({ key: fileKey, item: file }) => (
              <section key={fileKey} className="sn-diff__file" aria-label={file.path}>
                <header className="sn-diff__header">
                  <span className="sn-diff__path" title={file.path}>
                    {file.path}
                  </span>
                  {stats(file.additions, file.deletions)}
                </header>
                {file.binary ? (
                  <p className="sn-diff__empty">{messages.diff.binary}</p>
                ) : file.hunks.length === 0 ? (
                  <p className="sn-diff__empty">{messages.diff.empty}</p>
                ) : (
                  // biome-ignore lint/a11y/noNoninteractiveTabindex: bloco rolável precisa de foco para rolar com o teclado (WCAG 2.1.1)
                  <div className="sn-diff__body" tabIndex={0} role="group" aria-label={file.path}>
                    <div className="sn-diff__rows">
                      {withKeys(file.hunks, (hunk) => hunk.header).map(({ key: hunkKey, item: hunk }) => (
                        <div key={hunkKey} className="sn-diff__hunk">
                          <div className="sn-diff__hunk-header">{hunk.header}</div>
                          {withKeys(
                            hunk.lines,
                            (line) => `${line.kind}:${line.oldNumber ?? ""}:${line.newNumber ?? ""}:${line.content}`,
                          ).map(({ key: lineKey, item: line }) => (
                            <div
                              key={lineKey}
                              className={`sn-diff__line sn-diff__line--${line.kind}`}
                              data-kind={line.kind}
                            >
                              <span className="sn-diff__num" aria-hidden>
                                {line.oldNumber ?? ""}
                              </span>
                              <span className="sn-diff__num sn-diff__num--new" aria-hidden>
                                {line.newNumber ?? ""}
                              </span>
                              <span className="sn-diff__sign">{GLYPH[line.kind] ?? " "}</span>
                              <code className="sn-diff__code">{line.content || " "}</code>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            ),
          )}
        </>
      )}
    </div>
  );
}
