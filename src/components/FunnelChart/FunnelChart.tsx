import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./FunnelChart.css";

export interface FunnelStep {
  label: string;
  value: number;
}

export interface FunnelChartProps extends HTMLAttributes<HTMLOListElement> {
  /** Etapas em ordem, da entrada à conversão. */
  steps: FunnelStep[];
  /** Título acessível. */
  label: string;
  format?: (n: number) => string;
}

/** Funil de conversão: cada barra é proporcional à primeira etapa e mostra quanto sobrou da anterior. */
export function FunnelChart({ steps, label, format = String, className, ...rest }: FunnelChartProps) {
  const { locale, messages } = useSonido();
  const top = Math.max(...steps.map((s) => s.value), 0) || 1;
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 });
  return (
    <ol data-slot="funnel-chart" className={cx("sn-funnel", className)} aria-label={label} {...rest}>
      {steps.map((step, i) => {
        const before = steps[i - 1]?.value;
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: etapas em ordem fixa
          <li key={`${step.label}-${i}`} className="sn-funnel__step">
            <span className="sn-funnel__head">
              <strong>{step.label}</strong>
              <span>
                {format(step.value)}
                {before ? ` · ${messages.ofPrevious(percent.format(step.value / before))}` : ""}
              </span>
            </span>
            <span
              className="sn-funnel__bar"
              style={{ width: `${(Math.max(0, step.value) / top) * 100}%` }}
              aria-hidden="true"
            />
          </li>
        );
      })}
    </ol>
  );
}
