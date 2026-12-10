import { type HTMLAttributes, type ReactNode, useState } from "react";
import { cx } from "../../utils/cx";
import { DataState } from "../DataState/DataState";
import { useSonido } from "../SonidoProvider";
import "./CandlestickChart.css";

export interface Candle {
  /** Rótulo do período (dia, hora). */
  label: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface CandlestickChartProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  data: Candle[];
  /** Título acessível; também é a legenda da tabela oculta. */
  label: string;
  format?: (n: number) => string;
  /** Altura da área de plotagem em px. */
  height?: number;
  loading?: boolean;
  error?: boolean | ReactNode;
  onRetry?: () => void;
  className?: string;
}

/**
 * Abertura, máxima, mínima e fechamento por período. Alta é vazada e baixa é cheia,
 * então a direção não depende de distinguir verde de vermelho.
 */
export function CandlestickChart({
  data,
  label,
  format = String,
  height = 220,
  loading,
  error,
  onRetry,
  className,
  ...rest
}: CandlestickChartProps) {
  const { messages } = useSonido();
  const [active, setActive] = useState<number | null>(null);
  const min = Math.min(...data.map((d) => d.low));
  const max = Math.max(...data.map((d) => d.high));
  const span = max - min || 1;
  const y = (v: number) => 100 - ((v - min) / span) * 100;
  const shown = data[active ?? data.length - 1];
  const t = messages.ohlc;
  return (
    <DataState
      loading={loading}
      error={error}
      onRetry={onRetry}
      empty={data.length === 0}
      minHeight={`${height + 60}px`}
    >
      <figure data-slot="candlestick-chart" className={cx("sn-candles", className)} {...rest}>
        {shown && (
          <p className="sn-candles__readout" aria-hidden="true">
            <strong>{shown.label}</strong>
            <span>
              {t.open} {format(shown.open)}
            </span>
            <span>
              {t.high} {format(shown.high)}
            </span>
            <span>
              {t.low} {format(shown.low)}
            </span>
            <span>
              {t.close} {format(shown.close)}
            </span>
          </p>
        )}
        <div className="sn-candles__body" aria-hidden="true">
          <div className="sn-candles__axis" style={{ height }}>
            <span>{format(max)}</span>
            <span>{format((max + min) / 2)}</span>
            <span>{format(min)}</span>
          </div>
          <div className="sn-candles__plot" style={{ height }} onPointerLeave={() => setActive(null)}>
            {data.map((d, i) => {
              const up = d.close >= d.open;
              return (
                <div
                  // biome-ignore lint/suspicious/noArrayIndexKey: horários se repetem entre dias
                  key={`${d.label}-${i}`}
                  className={cx("sn-candles__slot", up ? "sn-candles__slot--up" : "sn-candles__slot--down")}
                  onPointerEnter={() => setActive(i)}
                >
                  <span className="sn-candles__wick" style={{ top: `${y(d.high)}%`, bottom: `${100 - y(d.low)}%` }} />
                  <span
                    className="sn-candles__box"
                    style={{
                      top: `${y(Math.max(d.open, d.close))}%`,
                      bottom: `${100 - y(Math.min(d.open, d.close))}%`,
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
        <figcaption className="sn-candles__legend">
          <span className="sn-candles__key sn-candles__key--up">{t.up}</span>
          <span className="sn-candles__key sn-candles__key--down">{t.down}</span>
        </figcaption>
        {/* O div recorta: uma tabela sozinha ignora a largura de 1px e vazaria no celular. */}
        <div className="sn-visually-hidden">
          <table>
            <caption>{label}</caption>
            <thead>
              <tr>
                <th scope="col">{t.period}</th>
                <th scope="col">{t.open}</th>
                <th scope="col">{t.high}</th>
                <th scope="col">{t.low}</th>
                <th scope="col">{t.close}</th>
              </tr>
            </thead>
            <tbody>
              {data.map((d, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: horários se repetem entre dias
                <tr key={`${d.label}-${i}`}>
                  <th scope="row">{d.label}</th>
                  <td>{format(d.open)}</td>
                  <td>{format(d.high)}</td>
                  <td>{format(d.low)}</td>
                  <td>{format(d.close)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </figure>
    </DataState>
  );
}
