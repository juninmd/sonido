import type { ReactNode } from "react";
import { cx } from "../../utils/cx";
import { seriesTone, toneVar } from "../../utils/tone";
import { useSize } from "../../utils/useSize";
import type { ChartSeries } from "../AreaChart";
import { axisScale } from "../AreaChart/chartUtils";
import { DataState } from "../DataState/DataState";
import { Legend } from "../Legend";
import { useSonido } from "../SonidoProvider";
import "./GroupedBarChart.css";

export interface GroupedBarChartProps {
  /** Título acessível. */
  label: string;
  /** Uma categoria por grupo de colunas (ex.: dias da semana). */
  labels: string[];
  /** Cada série vira uma coluna dentro do grupo (ex.: esta semana e a passada). */
  series: ChartSeries[];
  format?: (n: number) => string;
  height?: number;
  ticks?: number;
  legend?: boolean;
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

const PAD = { l: 48, r: 8, t: 12, b: 26 };

/** Colunas agrupadas para comparar séries por categoria. Valor negativo desce da linha do zero. Dica nativa em cada coluna e tabela oculta. */
function GroupedBarChartBody({
  label,
  labels,
  series,
  format: formatProp,
  height = 260,
  ticks = 4,
  legend = true,
}: Omit<GroupedBarChartProps, "loading" | "error" | "onRetry" | "emptyTitle" | "className">) {
  const { locale } = useSonido();
  const format = formatProp ?? ((n: number) => n.toLocaleString(locale));
  const [ref, { width: w }] = useSize<HTMLDivElement>();
  const W = Math.max(240, w);
  const iw = W - PAD.l - PAD.r;
  const ih = height - PAD.t - PAD.b;
  const { min, max, marks } = axisScale(
    series.flatMap((s) => s.values),
    ticks,
  );
  const y = (v: number) => PAD.t + ih - ((v - min) / (max - min)) * ih;
  const band = iw / Math.max(1, labels.length);
  const bw = Math.max(4, Math.min(22, (band * 0.7) / Math.max(1, series.length) - 3));
  return (
    <figure className="sn-gbar">
      {legend && series.length > 1 && (
        <Legend className="sn-gbar__legend" items={series.map((s) => ({ label: s.name, tone: s.tone }))} />
      )}
      <div ref={ref} className="sn-gbar__box">
        {w > 0 && (
          <svg viewBox={`0 0 ${W} ${height}`} width={W} height={height} aria-hidden className="sn-gbar__svg">
            {marks.map((v) => {
              return (
                <g key={v}>
                  <line
                    className={cx("sn-gbar__grid", min < 0 && v === 0 && "sn-gbar__zero")}
                    x1={PAD.l}
                    x2={W - PAD.r}
                    y1={y(v)}
                    y2={y(v)}
                  />
                  <text className="sn-gbar__tick" x={PAD.l - 8} y={y(v) + 4} textAnchor="end">
                    {format(v)}
                  </text>
                </g>
              );
            })}
            {labels.map((l, i) => {
              const cx0 = PAD.l + band * i + band / 2;
              const groupW = series.length * (bw + 3) - 3;
              return (
                // biome-ignore lint/suspicious/noArrayIndexKey: rótulos do eixo podem repetir; a ordem é fixa
                <g key={`${l}-${i}`}>
                  {series.map((s, si) => {
                    const v = s.values[i] ?? 0;
                    return (
                      <rect
                        key={s.name}
                        data-negative={v < 0 || undefined}
                        x={cx0 - groupW / 2 + si * (bw + 3)}
                        y={y(Math.max(0, v))}
                        width={bw}
                        height={Math.abs(y(v) - y(0))}
                        rx={Math.min(6, bw / 2)}
                        style={{ fill: toneVar(seriesTone(si, s.tone)) }}
                      >
                        <title>{`${s.name}, ${l}: ${format(v)}`}</title>
                      </rect>
                    );
                  })}
                  <text className="sn-gbar__tick" x={cx0} y={height - 6} textAnchor="middle">
                    {l}
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>
      <table className="sn-visually-hidden">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">{label}</th>
            {series.map((s) => (
              <th key={s.name} scope="col">
                {s.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {labels.map((l, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: rótulos do eixo podem repetir; a ordem é fixa
            <tr key={`${l}-${i}`}>
              <th scope="row">{l}</th>
              {series.map((s) => (
                <td key={s.name}>{format(s.values[i] ?? 0)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** GroupedBarChart com estados de carregando, erro e vazio (mesmo contrato do BarChart). */
export function GroupedBarChart({ loading, error, onRetry, emptyTitle, ...rest }: GroupedBarChartProps) {
  return (
    <DataState
      data-slot="grouped-bar-chart"
      loading={loading}
      error={error}
      onRetry={onRetry}
      empty={rest.labels.length === 0 || rest.series.length === 0}
      emptyTitle={emptyTitle}
      className={rest.className}
    >
      <GroupedBarChartBody {...rest} />
    </DataState>
  );
}
