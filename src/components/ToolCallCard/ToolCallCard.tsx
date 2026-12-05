import { Children, isValidElement, type ReactElement, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { CodeBlock } from "../CodeBlock";
import { useSonido } from "../SonidoProvider";
import { Spinner } from "../Spinner";
import "./ToolCallCard.css";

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

function formatDuration(ms: number, locale: string): string {
  if (ms < 1000) return `${Math.round(ms)} ms`;
  const seconds = ms / 1000;
  if (seconds < 60) {
    return new Intl.NumberFormat(locale, {
      style: "unit",
      unit: "second",
      unitDisplay: "narrow",
      maximumFractionDigits: seconds < 10 ? 1 : 0,
    }).format(seconds);
  }
  const minutes = Math.floor(seconds / 60);
  const rest = Math.round(seconds % 60);
  const min = new Intl.NumberFormat(locale, {
    style: "unit",
    unit: "minute",
    unitDisplay: "narrow",
    maximumFractionDigits: 0,
  }).format(minutes);
  if (!rest) return min;
  const sec = new Intl.NumberFormat(locale, {
    style: "unit",
    unit: "second",
    unitDisplay: "narrow",
    maximumFractionDigits: 0,
  }).format(rest);
  return `${min} ${sec}`;
}

function formatValue(value: unknown): { code: string; language: string } {
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
      try {
        return { code: JSON.stringify(JSON.parse(trimmed), null, 2), language: "json" };
      } catch {
        return { code: value, language: "" };
      }
    }
    return { code: value, language: "" };
  }
  try {
    const json = JSON.stringify(value, null, 2);
    if (json !== undefined) return { code: json, language: "json" };
  } catch {
    // valor circular ou não serializável cai no texto puro abaixo
  }
  return { code: String(value), language: "" };
}

function WrenchIcon() {
  return (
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
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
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

export interface ToolCallGroupProps {
  /** Cards `ToolCallCard` diretos; o grupo lê ícone, status e duração deles para o cabeçalho. */
  children: ReactNode;
  /** Rótulo quando nada está rodando. Padrão: texto interno "Usou N ferramentas". */
  label?: string;
  /** Rótulo com brilho enquanto algo roda. */
  runningLabel?: string;
  /** Duração total em ms; sem ela, soma a dos cards. */
  duration?: number;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/** Agrupa várias chamadas sob um cabeçalho que resume quantas foram e quanto levaram no total. */
export function ToolCallGroup({
  children,
  label,
  runningLabel,
  duration,
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  className,
}: ToolCallGroupProps) {
  const { locale, messages } = useSonido();
  const bodyId = useId();
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const isOpen = openProp ?? innerOpen;

  const cards = Children.toArray(children).filter(isValidElement) as ReactElement<{
    status?: ToolCallStatus;
    duration?: number;
  }>[];
  const anyRunning = cards.some((c) => c.props.status === "running");
  const sum = cards.reduce((acc, c) => acc + (c.props.duration ?? 0), 0);
  const total = duration ?? (sum > 0 ? sum : undefined);
  const headLabel = anyRunning ? (runningLabel ?? messages.usingTools) : (label ?? messages.usedTools(cards.length));

  return (
    <div data-slot="tool-call-group" className={cx("sn-toolcallgroup", className)}>
      <button
        type="button"
        className="sn-toolcallgroup__head"
        aria-expanded={isOpen}
        aria-controls={bodyId}
        onClick={() => {
          if (openProp === undefined) setInnerOpen(!isOpen);
          onOpenChange?.(!isOpen);
        }}
      >
        {anyRunning && <Spinner size={14} />}
        <span className="sn-toolcallgroup__label">{headLabel}</span>
        {total !== undefined && <span className="sn-toolcallgroup__time">{formatDuration(total, locale)}</span>}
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
        <div className="sn-toolcallgroup__body" id={bodyId}>
          {children}
        </div>
      )}
    </div>
  );
}
