import type { ReactNode } from "react";
import { seriesTone, type Tone, toneVar } from "../../utils/tone";
import { DataState } from "../DataState/DataState";
import { useSonido } from "../SonidoProvider";
import "./RadarChart.css";

export interface RadarDatum {
  label: string;
  value: number;
}

export interface RadarChartProps {
  /** Título acessível do gráfico (também vira a legenda da tabela). */
  label: string;
  data: RadarDatum[];
  /** Valor do anel externo. */
  max?: number;
  /** Lado do SVG em px. */
  size?: number;
  /** Quantos anéis de grade desenhar. */
  levels?: number;
  /** Tom da série única. */
  tone?: Tone;
  /** Mostra a lista de valores abaixo do gráfico. */
  showValues?: boolean;
  format?: (value: number, max: number) => string;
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

const point = (index: number, count: number, center: number, radius: number) => {
  const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
  return [center + Math.cos(angle) * radius, center + Math.sin(angle) * radius] as const;
};

const polygon = (count: number, center: number, radius: number) =>
  Array.from({ length: count }, (_, index) => point(index, count, center, radius))
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");

/** Radar de 3 a 8 eixos, sem biblioteca: grade, eixos, área e rótulos. */
function RadarChartBody({
  label,
  data,
  max = 100,
  size = 280,
  levels = 4,
  tone,
  showValues = false,
  format = (value) => `${Math.round(value)}`,
}: Omit<RadarChartProps, "loading" | "error" | "onRetry" | "emptyTitle" | "className">) {
  const { messages } = useSonido();
  const count = data.length;
  const center = size / 2;
  const radius = center - 46;
  const safeMax = max > 0 ? max : 1;
  const color = toneVar(seriesTone(0, tone));
  const shown = (value: number) => Math.min(safeMax, Math.max(0, value));
  const points = data.map((datum, index) => {
    const ratio = Math.min(1, Math.max(0, datum.value / safeMax));
    return point(index, count, center, radius * ratio);
  });
  const area = points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

  return (
    <figure className="sn-radar">
      {count >= 3 ? (
        <svg viewBox={`-48 -48 ${size + 96} ${size + 96}`} width={size} height={size} aria-hidden>
          {Array.from({ length: levels }, (_, index) => (index + 1) / levels).map((fraction) => (
            <polygon key={fraction} className="sn-radar__grid" points={polygon(count, center, radius * fraction)} />
          ))}
          {data.map((datum, index) => {
            const [x, y] = point(index, count, center, radius);
            const [labelX, labelY] = point(index, count, center, radius + 24);
            const anchor = Math.abs(labelX - center) < 8 ? "middle" : labelX > center ? "start" : "end";
            return (
              <g key={datum.label}>
                <line className="sn-radar__axis" x1={center} y1={center} x2={x} y2={y} />
                <text className="sn-radar__label" x={labelX} y={labelY + 4} textAnchor={anchor}>
                  {datum.label}
                </text>
              </g>
            );
          })}
          <polygon className="sn-radar__area" points={area} style={{ fill: color, stroke: color }} />
          {points.map(([x, y], index) => (
            <circle key={data[index].label} className="sn-radar__dot" cx={x} cy={y} r={3} style={{ fill: color }} />
          ))}
        </svg>
      ) : (
        <p className="sn-radar__hint">{messages.radarMinAxes}</p>
      )}

      {showValues && (
        <ul className="sn-radar__values">
          {data.map((datum) => (
            <li key={datum.label}>
              <span>{datum.label}</span>
              <b>{format(shown(datum.value), safeMax)}</b>
            </li>
          ))}
        </ul>
      )}

      <table className="sn-visually-hidden">
        <caption>{label}</caption>
        <tbody>
          {data.map((datum) => (
            <tr key={datum.label}>
              <th scope="row">{datum.label}</th>
              <td>{format(shown(datum.value), safeMax)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** RadarChart com estados de carregando, erro e vazio (mesmo contrato dos outros gráficos). */
export function RadarChart({ loading, error, onRetry, emptyTitle, ...rest }: RadarChartProps) {
  return (
    <DataState
      data-slot="radar-chart"
      loading={loading}
      error={error}
      onRetry={onRetry}
      empty={rest.data.length === 0}
      emptyTitle={emptyTitle}
      className={rest.className}
    >
      <RadarChartBody {...rest} />
    </DataState>
  );
}
