import type { ReactNode } from "react";
import { cx } from "../../utils/cx";
import { DataState } from "../DataState/DataState";
import "./BarChart.css";

export interface BarDatum {
  label: string;
  value: number;
}

export interface BarChartProps {
  data: BarDatum[];
  /** Título acessível; também vira a legenda da tabela oculta. */
  label: string;
  format?: (n: number) => string;
  /** `columns` (vertical) ou `bars` (horizontal). */
  orientation?: "columns" | "bars";
  height?: number;
  /** Rótulo da barra em destaque: as outras ficam neutras, para o olho ir direto nela. */
  highlight?: string;
  /** Carregando: mostra o esqueleto no lugar do conteúdo. */
  loading?: boolean;
  /** Erro ao carregar: `true` ou o texto do erro. */
  error?: boolean | ReactNode;
  /** Mostra "Tentar de novo" no estado de erro. */
  onRetry?: () => void;
  /** Título do estado vazio (sem dados). */
  emptyTitle?: string;
  className?: string;
}

/** Gráfico de barras só com CSS (nerd-watch): texto nítido, valor negativo do outro lado do zero e tabela para leitores de tela. */
export function BarChart({
  data,
  label,
  format = String,
  orientation = "columns",
  height = 160,
  highlight,
  loading,
  error,
  onRetry,
  emptyTitle,
  className,
}: BarChartProps) {
  // Só valores abaixo de 1 (taxas, frações) também usam a altura toda.
  const min = Math.min(0, ...data.map((d) => d.value));
  const span = Math.max(0, ...data.map((d) => d.value)) - min || 1;
  const zero = -min / span;
  return (
    <DataState
      data-slot="bar-chart"
      loading={loading}
      error={error}
      onRetry={onRetry}
      empty={data.length === 0}
      emptyTitle={emptyTitle}
      className={className}
    >
      <figure
        className={cx(
          "sn-chart",
          `sn-chart--${orientation}`,
          highlight !== undefined && "sn-chart--focus",
          min < 0 && "sn-chart--signed",
        )}
        style={{ ["--sn-chart-h" as string]: `${height}px`, ["--sn-zero" as string]: zero }}
      >
        <div className="sn-chart__plot" aria-hidden>
          {data.map((d, i) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: lista estática; o índice só separa rótulos repetidos
              key={`${d.label}-${i}`}
              className="sn-chart__item"
              data-hot={highlight === d.label || undefined}
              data-tip={`${d.label}: ${format(d.value)}`}
            >
              <div className="sn-chart__track">
                <div
                  className="sn-chart__bar"
                  data-negative={d.value < 0 || undefined}
                  style={{ ["--sn-v" as string]: Math.abs(d.value) / span }}
                />
              </div>
              <span className="sn-chart__label">{d.label}</span>
              <span className="sn-chart__value">{format(d.value)}</span>
            </div>
          ))}
        </div>
        <table className="sn-visually-hidden">
          <caption>{label}</caption>
          <tbody>
            {data.map((d, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: lista estática; o índice só separa rótulos repetidos
              <tr key={`${d.label}-${i}`}>
                <th scope="row">{d.label}</th>
                <td>{format(d.value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
    </DataState>
  );
}
