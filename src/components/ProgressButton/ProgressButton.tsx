import type { CSSProperties } from "react";
import { cx } from "../../utils/cx";
import { Button, type ButtonProps } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./ProgressButton.css";

export type ProgressButtonStatus = "idle" | "busy" | "done" | "error";

export interface ProgressButtonProps extends Omit<ButtonProps, "href" | "asChild" | "loading" | "appearance"> {
  /** Em que pé está a ação. */
  status?: ProgressButtonStatus;
  /** Andamento de 0 a 100 enquanto `status="busy"`. */
  progress?: number;
  /** Rótulo durante a ação; recebe o andamento arredondado. */
  busyLabel?: (progress: number) => string;
  /** Rótulo ao terminar. */
  doneLabel?: string;
  /** Rótulo quando falha; o clique tenta de novo. */
  errorLabel?: string;
}

/** Botão que mostra o andamento dentro dele: baixar, exportar, enviar. Mantém o foco durante a ação. */
export function ProgressButton({
  status = "idle",
  progress = 0,
  busyLabel = (p) => `${p}%`,
  doneLabel,
  errorLabel,
  variant = "primary",
  children,
  className,
  style,
  onClick,
  ...rest
}: ProgressButtonProps) {
  const { messages } = useSonido();
  const pct = Math.round(Math.min(100, Math.max(0, Number.isFinite(progress) ? progress : 0)));
  const label =
    status === "busy"
      ? busyLabel(pct)
      : status === "done"
        ? (doneLabel ?? messages.done)
        : status === "error"
          ? (errorLabel ?? messages.retry)
          : children;
  const busy = status === "busy";
  return (
    <>
      <Button
        data-slot="progress-button"
        variant={status === "error" ? "danger" : variant}
        className={cx("sn-progbtn", `sn-progbtn--${status}`, className)}
        style={{ "--sn-progbtn": pct / 100, ...style } as CSSProperties}
        aria-busy={busy || undefined}
        aria-disabled={busy || undefined}
        onClick={busy ? (e) => e.preventDefault() : onClick}
        {...rest}
      >
        <span className="sn-progbtn__fill" aria-hidden="true" />
        {status === "done" && (
          <svg
            className="sn-progbtn__check"
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        )}
        <span className="sn-progbtn__text">{label}</span>
      </Button>
      <span className="sn-visually-hidden" role="status">
        {status === "done" || status === "error" ? label : ""}
      </span>
    </>
  );
}
