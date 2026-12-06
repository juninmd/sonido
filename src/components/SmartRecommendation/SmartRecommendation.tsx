import { type HTMLAttributes, useId, useState } from "react";
import { cx } from "../../utils/cx";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./SmartRecommendation.css";

export interface RecommendationOption {
  id: string;
  label: string;
  reason: string;
  /** Força do sinal, de 0 a 3. */
  signal: number;
}

export interface SmartRecommendationProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "defaultValue"> {
  /** A primeira é a recomendada; o resto são as alternativas. */
  options: RecommendationOption[];
  /** Título do cartão. Padrão: texto interno "Recomendação inteligente". */
  title?: string;
  onAccept?: (option: RecommendationOption) => void;
  onUndo?: (option: RecommendationOption) => void;
  /** Começa com o motivo visível. Padrão `true`. */
  defaultOpen?: boolean;
}

function SignalBars({ signal }: { signal: number }) {
  return (
    <span className="sn-smartrec__bars" aria-hidden>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={cx("sn-smartrec__bar", signal > i && "sn-smartrec__bar--on")}
          style={{ height: `${6 + i * 4}px` }}
        />
      ))}
    </span>
  );
}

/** Cartão de sugestão com sinal de confiança, alternativas para trocar e aceitar com desfazer. */
export function SmartRecommendation({
  options,
  title,
  onAccept,
  onUndo,
  defaultOpen = true,
  className,
  ...rest
}: SmartRecommendationProps) {
  const { messages } = useSonido();
  const bodyId = useId();
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(defaultOpen);
  const [altOpen, setAltOpen] = useState(false);
  const [acceptedId, setAcceptedId] = useState<string | null>(null);
  const option = options[Math.min(current, Math.max(0, options.length - 1))];
  if (!option) return null;

  const accept = () => {
    setAcceptedId(option.id);
    onAccept?.(option);
  };
  const undo = () => {
    setAcceptedId(null);
    onUndo?.(option);
  };

  return (
    <section
      data-slot="smart-recommendation"
      aria-label={title ?? messages.smartTitle}
      className={cx("sn-smartrec", className)}
      onKeyDown={(e) => {
        if (e.key === "Escape") setAltOpen(false);
      }}
      {...rest}
    >
      <button
        type="button"
        className="sn-smartrec__head"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((v) => !v)}
      >
        <svg
          viewBox="0 0 24 24"
          width="17"
          height="17"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className="sn-smartrec__spark"
        >
          <path d="M12 3v3m0 12v3M5.2 5.2l2.1 2.1m9.4 9.4 2.1 2.1M3 12h3m12 0h3M5.2 18.8l2.1-2.1m9.4-9.4 2.1-2.1" />
        </svg>
        <span className="sn-smartrec__title">{title ?? messages.smartTitle}</span>
        <Badge tone="accent">{messages.recommended}</Badge>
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
          className={cx("sn-smartrec__chevron", open && "sn-smartrec__chevron--open")}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div className="sn-smartrec__body" id={bodyId}>
          {acceptedId ? (
            <div className="sn-smartrec__accepted">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span className="sn-smartrec__acceptedlabel">{messages.acceptedOption(option.label)}</span>
              <Button type="button" variant="ghost" size="sm" onClick={undo}>
                {messages.undo}
              </Button>
            </div>
          ) : (
            <>
              <p className="sn-smartrec__option">
                <span className="sn-smartrec__optlabel">{option.label}</span>
                <span className="sn-smartrec__signal">
                  <SignalBars signal={option.signal} />
                  <span className="sn-smartrec__signalword">{messages.signalWord(option.signal)}</span>
                </span>
              </p>
              <p className="sn-smartrec__reason">{option.reason}</p>
              {altOpen && (
                <div role="menu" aria-label={messages.otherOptions} className="sn-smartrec__alts">
                  {options.map((opt, i) => (
                    <button
                      key={opt.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={i === current}
                      className={cx("sn-smartrec__alt", i === current && "sn-smartrec__alt--current")}
                      onClick={() => {
                        setCurrent(i);
                        setAltOpen(false);
                      }}
                    >
                      <span className="sn-smartrec__altlabel">{opt.label}</span>
                      <span className="sn-smartrec__altdim">{opt.reason}</span>
                    </button>
                  ))}
                </div>
              )}
              <div className="sn-smartrec__actions">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-expanded={altOpen}
                  onClick={() => setAltOpen((v) => !v)}
                >
                  {messages.otherOptions}
                </Button>
                <Button type="button" size="sm" onClick={accept}>
                  {messages.accept}
                </Button>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}
