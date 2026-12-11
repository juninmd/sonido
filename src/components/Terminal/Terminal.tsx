import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { CopyField } from "../CopyField";
import { useSonido } from "../SonidoProvider";
import "./Terminal.css";

export interface TerminalLine {
  text: string;
  /** `command` ganha o prompt; `error` fica em vermelho. */
  kind?: "command" | "output" | "error";
}

export interface TerminalProps extends HTMLAttributes<HTMLElement> {
  /** Nome acessível, ex.: "Instalação". */
  label: string;
  lines: TerminalLine[];
  /** Mostra o campo para copiar os comandos de uma vez. */
  copyable?: boolean;
}

/** Saída de terminal para documentação e logs, com os comandos separados da resposta. */
export function Terminal({ label, lines, copyable, className, ...rest }: TerminalProps) {
  const { messages } = useSonido();
  const commands = lines.filter((l) => l.kind === "command").map((l) => l.text);
  return (
    <figure data-slot="terminal" className={cx("sn-terminal", className)} {...rest}>
      <figcaption className="sn-terminal__title">{label}</figcaption>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: bloco rolável precisa de foco para rolar com o teclado (WCAG 2.1.1) */}
      <pre className="sn-terminal__body" tabIndex={0}>
        {lines.map((line, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: linhas de log se repetem
          <span key={i} className={`sn-terminal__line sn-terminal__line--${line.kind ?? "output"}`}>
            {line.text}
            {"\n"}
          </span>
        ))}
      </pre>
      {copyable && commands.length > 0 && <CopyField label={messages.copy} value={commands.join(" && ")} />}
    </figure>
  );
}
