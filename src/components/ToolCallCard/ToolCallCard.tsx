import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { CodeBlock } from "../CodeBlock";
import { useSonido } from "../SonidoProvider";
import { Spinner } from "../Spinner";
import "./ToolCallCard.css";
import { formatDuration, formatValue, WrenchIcon } from "./tool-call-format";

export type ToolCallStatus = "running" | "success" | "error";

export interface ToolCallCardProps {
  /** Nome da ferramenta como o agente chamou, em mono. Ex.: `search_web`. */
  name: string;
  /** Resumo curto ao lado do nome; trunca com reticências. */
  summary?: ReactNode;
  /** Estado da chamada. */
  status?: ToolCallStatus;
  /** Ícone no tile à esquerda. Padrão: chave de ferramenta. */
  icon?: ReactNode;
  /** Argumentos: objetos são impressos como JSON; strings JSON são interpretadas; o resto fica como texto. */
  args?: unknown;
  /** O que a ferramenta devolveu, no mesmo formato de `args`. */
  result?: unknown;
  /** Mensagem de erro, mostrada no corpo quando `status="error"`. */
  error?: string;
  /** Início em ms desde a época: o cronômetro ao vivo conta daqui. */
  startedAt?: number;
  /** Duração final em ms. Sem ela, vale o tempo medido enquanto rodava. */
  duration?: number;
  /** Começa expandido (não controlado). */
  defaultOpen?: boolean;
  /** Expandido controlado. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Abre sozinho quando a chamada falha (e fecha na próxima execução), salvo toque manual. Padrão `true`. */
  openOnError?: boolean;
  /** Botão de tentar de novo ao lado do erro. */
  onRetry?: () => void;
  /** Altura em px até onde argumentos e resultado crescem antes de ganhar "Mostrar tudo". Padrão 220. */
  maxCodeHeight?: number;
  className?: string;
}

/** Uma chamada de ferramenta do agente em uma linha, com status e duração; abre para argumentos e resultado. */
export function ToolCallCard({
  name,
  summary,
  status = "success",
  icon,
  args,
  result,
  error,
  startedAt,
  duration,
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  openOnError = true,
  onRetry,
  maxCodeHeight = 220,
  className,
}: ToolCallCardProps) {
  const { locale, messages } = useSonido();
  const bodyId = useId();
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const [showAll, setShowAll] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [announce, setAnnounce] = useState("");
  const isOpen = openProp ?? innerOpen;
  const touched = useRef(false);
  const startRef = useRef<number | undefined>(startedAt);
  const prevStatus = useRef(status);

  useEffect(() => {
    if (status === "running") {
      if (startRef.current === undefined) startRef.current = startedAt ?? Date.now();
      const id = window.setInterval(() => setNow(Date.now()), 200);
      return () => window.clearInterval(id);
    }
  }, [status, startedAt]);

  useEffect(() => {
    if (prevStatus.current !== status) {
      setAnnounce(
        status === "running"
          ? messages.toolRunning(name)
          : status === "error"
            ? `${messages.toolFailed(name)}${error ? `: ${error}` : ""}`
            : messages.toolFinished(name),
      );
      prevStatus.current = status;
    }
  }, [status, name, error, messages]);

  useEffect(() => {
    if (openProp !== undefined || touched.current) return;
    if (status === "error" && openOnError) setInnerOpen(true);
    else if (status === "running") setInnerOpen(false);
  }, [status, openOnError, openProp]);

  const elapsed = duration ?? (startRef.current !== undefined ? Math.max(0, now - startRef.current) : undefined);
  const toggle = () => {
    touched.current = true;
    if (openProp === undefined) setInnerOpen(!isOpen);
    onOpenChange?.(!isOpen);
  };

  const argsFmt = args !== undefined ? formatValue(args) : null;
  const resultFmt = result !== undefined ? formatValue(result) : null;
  const longCode = [argsFmt, resultFmt].some((f) => f && f.code.split("\n").length > 14);

  const section = (label: string, fmt: { code: string; language: string }, copyLabel: string) => (
    <div className="sn-toolcall__section">
      <span className="sn-toolcall__label">{label}</span>
      <CodeBlock
        code={fmt.code}
        language={fmt.language}
        wrap
        copyLabel={copyLabel}
        maxHeight={showAll ? undefined : maxCodeHeight}
      />
    </div>
  );

  return (
    <div data-slot="tool-call-card" className={cx("sn-toolcall", className)} data-status={status}>
      <button
        type="button"
        className="sn-toolcall__head"
        aria-expanded={isOpen}
        aria-controls={bodyId}
        onClick={toggle}
      >
        <span className="sn-toolcall__icon" aria-hidden>
          {icon ?? <WrenchIcon />}
        </span>
        <span className="sn-toolcall__main">
          <span className="sn-toolcall__name">{name}</span>
          {summary && <span className="sn-toolcall__summary">{summary}</span>}
        </span>
        <span className="sn-toolcall__status">
          {status === "running" && (
            <>
              <Spinner size={14} />
              {elapsed !== undefined && <span className="sn-toolcall__time">{formatDuration(elapsed, locale)}</span>}
            </>
          )}
          {status === "success" && (
            <>
              <svg
                viewBox="0 0 24 24"
                width="15"
                height="15"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {elapsed !== undefined && <span className="sn-toolcall__time">{formatDuration(elapsed, locale)}</span>}
            </>
          )}
          {status === "error" && <Badge tone="danger">{messages.failedShort}</Badge>}
        </span>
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
          className={cx("sn-toolcall__chevron", isOpen && "sn-toolcall__chevron--open")}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {isOpen && (
        <div className="sn-toolcall__body" id={bodyId}>
          {argsFmt && section(messages.argumentsLabel, argsFmt, messages.copyArguments)}
          {resultFmt && section(messages.resultLabel, resultFmt, messages.copyResult)}
          {status === "running" && result === undefined && (
            <p className="sn-toolcall__waiting">{messages.toolWaiting}</p>
          )}
          {status === "error" && (
            <div className="sn-toolcall__errorbox">
              <p className="sn-toolcall__error">
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                  <path d="M12 9v4M12 17h.01" />
                </svg>
                <span>{error ?? messages.failedShort}</span>
              </p>
              {onRetry && (
                <Button type="button" variant="secondary" size="sm" onClick={onRetry}>
                  {messages.retry}
                </Button>
              )}
            </div>
          )}
          {longCode && (
            <button
              type="button"
              className="sn-toolcall__showall"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
            >
              {showAll ? messages.showLess : messages.showAll}
            </button>
          )}
        </div>
      )}
      <span className="sn-visually-hidden" role="status">
        {announce}
      </span>
    </div>
  );
}
