import { Children, isValidElement, type ReactElement, type ReactNode, useId, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import { Spinner } from "../Spinner";
import "./ToolCallCard.css";
import type { ToolCallStatus } from "./ToolCallCard";
import { formatDuration } from "./tool-call-format";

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
