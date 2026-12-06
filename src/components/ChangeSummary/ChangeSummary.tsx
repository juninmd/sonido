import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./ChangeSummary.css";

export type ChangeTone = "good" | "bad" | "neutral";
export type ChangeDirection = "up" | "down";

export interface MetricChange {
  /** Nome da métrica. */
  label: string;
  /** O que mudou, em palavras (ex.: "Subiu 6,1% para 18,2 mil"). */
  change: string;
  /** Cor da tendência: bom ou ruim para o negócio, não só subiu/desceu. */
  tone?: ChangeTone;
  /** Seta da tendência; sem ela, nenhuma seta aparece. */
  direction?: ChangeDirection;
}

export interface ChangeSummaryProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Uma métrica por linha; até umas seis leem bem. */
  changes: MetricChange[];
  /** Título do cartão. Padrão: texto interno "O que mudou". */
  title?: string;
  /** Texto pequeno à direita do título (ex.: o período). */
  period?: string;
  /** Ícone à esquerda do título. */
  icon?: ReactNode;
}

/** Resumo do que mudou desde a última vez: uma métrica por linha, com a tendência em palavra e cor. */
export function ChangeSummary({ changes, title, period, icon, className, ...rest }: ChangeSummaryProps) {
  const { messages } = useSonido();
  if (!changes.length) return null;
  return (
    <section data-slot="change-summary" className={cx("sn-changesummary", className)} {...rest}>
      <header className="sn-changesummary__head">
        <span className="sn-changesummary__icon" aria-hidden>
          {icon ?? (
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
              <path d="m3 17 6-6 4 4 8-8" />
              <path d="M15 7h6v6" />
            </svg>
          )}
        </span>
        <h3 className="sn-changesummary__title">{title ?? messages.whatsChanged}</h3>
        {period && <span className="sn-changesummary__period">{period}</span>}
      </header>
      <dl className="sn-changesummary__list">
        {changes.map((c) => (
          <div key={c.label} className="sn-changesummary__row">
            <dt className="sn-changesummary__label">{c.label}</dt>
            <dd className={cx("sn-changesummary__change", `sn-changesummary__change--${c.tone ?? "neutral"}`)}>
              {c.direction && (
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {c.direction === "up" ? <path d="M7 17 17 7M8 7h9v9" /> : <path d="m7 7 10 10M17 8v9h-9" />}
                </svg>
              )}
              <span>{c.change}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
