import type { ReactNode } from "react";
import { type PointerEvent, useId, useState } from "react";
import { seriesTone, type Tone, toneVar } from "../../utils/tone";
import { useSize } from "../../utils/useSize";
import { DataState } from "../DataState/DataState";
import { Legend } from "../Legend";
import { useSonido } from "../SonidoProvider";
import { niceMax, smoothPath } from "./chartUtils";
import "./AreaChart.css";

export interface ChartSeries {
  name: string;
  values: number[];
  /** Cor da série; sem tom, segue a ordem padrão. */
  tone?: Tone;
}

export interface AreaChartProps {
  /** Título acessível; também vira a legenda da tabela oculta. */
  label: string;
  /** Rótulos do eixo X, um por ponto. */
  labels: string[];
  series: ChartSeries[];
  /** Formata os valores do eixo e do tooltip. */
  format?: (n: number) => string;
  height?: number;
  /** `area` (preenchida) ou `line`. */
  variant?: "area" | "line";
  /** Quantas linhas de grade no eixo Y. */
  ticks?: number;
  /** Mostra a legenda acima do gráfico. */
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

const PAD = { l: 48, r: 12, t: 12, b: 26 };

/**
 * Gráfico de área ou linha com várias séries: grade, eixo, ponto final destacado e tooltip que segue o
 * ponteiro com todas as séries daquele ponto. Cores vêm do tema. Tem tabela oculta para leitores de tela.
 */
function AreaChartBody({
  label,
  labels,
  series,
  format: formatProp,
  height = 260,
  variant = "area",
  ticks = 4,
  legend = true,
}: Omit<AreaChartProps, "loading" | "error" | "onRetry" | "emptyTitle" | "className">) {
  const { locale } = useSonido();
  const format = formatProp ?? ((n: number) => n.toLocaleString(locale));
  const [ref, { width: w }] = useSize<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  const gid = useId().replace(/:/g, "");
  const W = Math.max(240, w);
  const n = labels.length;
  const iw = W - PAD.l - PAD.r;
  const ih = height - PAD.t - PAD.b;
  const all = series.flatMap((s) => s.values);
  const lowest = Math.min(0, ...all);
  // Com valores negativos (saldo, variação) o eixo desce abaixo do zero, em passos iguais aos de cima.
  const step = niceMax(Math.max(0, ...all, -lowest) / ticks);
  const min = lowest < 0 ? -step * Math.ceil(-lowest / step) : 0;
  const max = lowest < 0 ? step * Math.ceil(Math.max(0, ...all) / step) : niceMax(Math.max(0, ...all));
  const marks =
    lowest < 0
      ? Array.from({ length: Math.round((max - min) / step) + 1 }, (_, t) => min + step * t)
      : Array.from({ length: ticks + 1 }, (_, t) => (max / ticks) * t);
  const x = (i: number) => PAD.l + (n <= 1 ? iw / 2 : (i / (n - 1)) * iw);
  const y = (v: number) => PAD.t + ih - ((v - min) / (max - min)) * ih;
  const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(iw / 70))));

  const move = (e: PointerEvent<SVGRectElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const i = Math.round(((e.clientX - r.left) / Math.max(1, r.width)) * (n - 1));
    setHover(Math.max(0, Math.min(n - 1, i)));
  };

  return (
    <figure className="sn-areachart">
      {legend && series.length > 1 && (
        <Legend className="sn-areachart__legend" items={series.map((s) => ({ label: s.name, tone: s.tone }))} />
      )}
      <div ref={ref} className="sn-areachart__box">
        {w > 0 && (
          <svg viewBox={`0 0 ${W} ${height}`} width={W} height={height} aria-hidden className="sn-areachart__svg">
            {marks.map((v) => (
              <g key={v}>
                <line className="sn-areachart__grid" x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} />
                <text className="sn-areachart__tick" x={PAD.l - 8} y={y(v) + 4} textAnchor="end">
                  {format(v)}
                </text>
              </g>
            ))}
            {labels.map((l, i) =>
              i % every === 0 ? (
                // biome-ignore lint/suspicious/noArrayIndexKey: rótulos do eixo podem repetir; a ordem é fixa
                <text key={`${l}-${i}`} className="sn-areachart__tick" x={x(i)} y={height - 6} textAnchor="middle">
                  {l}
                </text>
              ) : null,
            )}
            {series.map((s, si) => {
              const c = toneVar(seriesTone(si, s.tone));
              const pts = s.values.map((v, i) => [x(i), y(v)] as [number, number]);
              const d = smoothPath(pts);
              const last = pts[pts.length - 1];
              return (
                <g key={s.name}>
                  {variant === "area" && (
                    <>
                      <defs>
                        <linearGradient id={`${gid}-${si}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" style={{ stopColor: c, stopOpacity: 0.35 }} />
                          <stop offset="1" style={{ stopColor: c, stopOpacity: 0 }} />
                        </linearGradient>
                      </defs>
                      <path d={`${d}L${x(n - 1)} ${y(0)}L${x(0)} ${y(0)}Z`} style={{ fill: `url(#${gid}-${si})` }} />
                    </>
                  )}
                  <path d={d} className="sn-areachart__line" style={{ stroke: c }} />
                  {last && <circle cx={last[0]} cy={last[1]} r={4} className="sn-areachart__dot" style={{ fill: c }} />}
                </g>
              );
            })}
            {hover != null && (
              <g>
                <line className="sn-areachart__cross" x1={x(hover)} x2={x(hover)} y1={PAD.t} y2={PAD.t + ih} />
                {series.map((s, si) => (
                  <circle
                    key={s.name}
                    cx={x(hover)}
                    cy={y(s.values[hover] ?? 0)}
                    r={4}
                    className="sn-areachart__dot"
                    style={{ fill: toneVar(seriesTone(si, s.tone)) }}
                  />
                ))}
              </g>
            )}
            <rect
              x={PAD.l}
              y={PAD.t}
              width={iw}
              height={ih}
              fill="transparent"
              onPointerMove={move}
              onPointerLeave={() => setHover(null)}
            />
          </svg>
        )}
        {hover != null && (
          <div
            className="sn-areachart__tip"
            style={{
              left: Math.max(80, Math.min(W - 80, x(hover))),
              top: Math.min(...series.map((s) => y(s.values[hover] ?? 0))),
            }}
          >
            <b>{labels[hover]}</b>
            {series.map((s, si) => (
              <span key={s.name} className="sn-areachart__row">
                <i style={{ background: toneVar(seriesTone(si, s.tone)) }} />
                {s.name}
                <b>{format(s.values[hover] ?? 0)}</b>
              </span>
            ))}
          </div>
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

/** AreaChart com estados de carregando, erro e vazio (mesmo contrato do BarChart). */
export function AreaChart({ loading, error, onRetry, emptyTitle, ...rest }: AreaChartProps) {
  return (
    <DataState
      data-slot="area-chart"
      loading={loading}
      error={error}
      onRetry={onRetry}
      empty={rest.labels.length === 0 || rest.series.length === 0}
      emptyTitle={emptyTitle}
      className={rest.className}
    >
      <AreaChartBody {...rest} />
    </DataState>
  );
}
