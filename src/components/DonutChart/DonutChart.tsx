import type { ReactNode } from "react";
import { cx } from "../../utils/cx";
import { seriesTone, type Tone, toneVar } from "../../utils/tone";
import { DataState } from "../DataState/DataState";
import { Legend } from "../Legend";
import "./DonutChart.css";

export interface DonutDatum {
  label: string;
  value: number;
  tone?: Tone;
}

export interface DonutChartProps {
  /** Título acessível. */
  label: string;
  data: DonutDatum[];
  /** Diâmetro em px. */
  size?: number;
  /** Espessura do anel, de 0 a 1 do raio. */
  thickness?: number;
  /** Valor grande no centro (ex.: "58%"). */
  centerValue?: ReactNode;
  /** Texto pequeno abaixo do valor central. */
  centerLabel?: ReactNode;
  /** Mostra a legenda com percentuais. */
  legend?: boolean;
  format?: (value: number, share: number) => string;
  /** Carregando: mostra o esqueleto no lugar do gráfico. */
  loading?: boolean;
  /** Erro ao carregar: `true` ou o texto do erro. */
  error?: boolean | ReactNode;
  /** Mostra "Tentar de novo" no estado de erro. */
  onRetry?: () => void;
  /** Título do estado vazio (sem dados). */
  emptyTitle?: string;
  className?: string;
}

/** Gráfico de rosca: fatias com respiro entre si, valor no centro e legenda com percentuais. */
function DonutChartBody({
  label,
  data,
  size = 220,
  thickness = 0.38,
  centerValue,
  centerLabel,
  legend = true,
  format = (_v, share) => `${Math.round(share * 100)}%`,
  className,
}: Omit<DonutChartProps, "loading" | "error" | "onRetry" | "emptyTitle">) {
  const total = data.reduce((a, d) => a + Math.max(0, d.value), 0) || 1;
  const R = size / 2 - 2;
  const r = R * (1 - thickness);
  const c = size / 2;
  const gap = data.length > 1 ? 0.02 : 0;
  let a0 = -Math.PI / 2;
  const p = (a: number, rr: number) => `${c + Math.cos(a) * rr} ${c + Math.sin(a) * rr}`;
  const arcs = data.map((d, i) => {
    const sweep = (Math.max(0, d.value) / total) * Math.PI * 2;
    const a1 = a0 + Math.max(0, sweep - gap);
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const path =
      sweep >= Math.PI * 2 - 0.001
        ? `M${p(0, R)}A${R} ${R} 0 1 1 ${p(Math.PI, R)}A${R} ${R} 0 1 1 ${p(0, R)}M${p(0, r)}A${r} ${r} 0 1 0 ${p(Math.PI, r)}A${r} ${r} 0 1 0 ${p(0, r)}Z`
        : `M${p(a0, R)}A${R} ${R} 0 ${large} 1 ${p(a1, R)}L${p(a1, r)}A${r} ${r} 0 ${large} 0 ${p(a0, r)}Z`;
    a0 += sweep;
    return { d, path, color: toneVar(seriesTone(i, d.tone)) };
  });
  return (
    <figure className={cx("sn-donut", className)}>
      <div className="sn-donut__ring" style={{ width: size, height: size }}>
        <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden>
          {arcs.map(({ d, path, color }) => (
            <path key={d.label} d={path} fillRule="evenodd" style={{ fill: color }}>
              <title>{`${d.label}: ${format(d.value, d.value / total)}`}</title>
            </path>
          ))}
        </svg>
        {(centerValue != null || centerLabel != null) && (
          <div className="sn-donut__center">
            {centerValue != null && <b>{centerValue}</b>}
            {centerLabel != null && <span>{centerLabel}</span>}
          </div>
        )}
      </div>
      {legend && (
        <Legend
          className="sn-donut__legend"
          label={label}
          items={data.map((d) => ({ label: `${d.label} ${format(d.value, d.value / total)}`, tone: d.tone }))}
        />
      )}
      <table className="sn-visually-hidden">
        <caption>{label}</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}>
              <th scope="row">{d.label}</th>
              <td>{format(d.value, d.value / total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** DonutChart com estados de carregando, erro e vazio (mesmo contrato do BarChart). */
export function DonutChart({ loading, error, onRetry, emptyTitle, ...rest }: DonutChartProps) {
  return (
    <DataState
      data-slot="donut-chart"
      loading={loading}
      error={error}
      onRetry={onRetry}
      empty={rest.data.length === 0}
      emptyTitle={emptyTitle}
      className={rest.className}
    >
      <DonutChartBody {...rest} />
    </DataState>
  );
}
