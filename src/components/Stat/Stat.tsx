import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { CountUp } from "../CountUp";
import { useSonido } from "../SonidoProvider";
import { Sparkline } from "../Sparkline";
import "./Stat.css";

export interface StatProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  label: string;
  value: number;
  format?: (n: number) => string;
  /** Variação em %, ex.: 12.5 ou -3. */
  delta?: number;
  /** Texto ao lado da variação, ex.: "vs. semana passada". */
  deltaLabel?: string;
  trend?: number[];
  icon?: ReactNode;
  className?: string;
}

/** Cartão de KPI: número animado, variação colorida e sparkline. */
export function Stat({ label, value, format, delta, deltaLabel, trend, icon, className, ...rest }: StatProps) {
  const { locale } = useSonido();
  const up = (delta ?? 0) > 0;
  const neutral = delta === 0;
  // Sem variação nem texto ao lado, o minigráfico ocupa a largura do cartão.
  const alone = delta == null && !deltaLabel;
  return (
    <div data-slot="stat" {...rest} className={cx("sn-stat", className)}>
      <div className="sn-stat__head">
        <span className="sn-stat__label">{label}</span>
        {icon && <span className="sn-stat__icon">{icon}</span>}
      </div>
      <div className="sn-stat__value">
        <CountUp value={value} format={format} />
      </div>
      <div className="sn-stat__foot">
        {delta != null && (
          <span
            className={cx(
              "sn-stat__delta",
              neutral ? "sn-stat__delta--neutral" : up ? "sn-stat__delta--up" : "sn-stat__delta--down",
            )}
          >
            {!neutral && (
              <>
                <span aria-hidden>{up ? "▲" : "▼"}</span>{" "}
              </>
            )}
            {Math.abs(delta).toLocaleString(locale)}%
            {!neutral && <span className="sn-visually-hidden">{up ? " de alta" : " de queda"}</span>}
          </span>
        )}
        {deltaLabel && <span className="sn-stat__hint">{deltaLabel}</span>}
        {trend && (
          <Sparkline
            data={trend}
            width={alone ? 320 : 96}
            height={alone ? 48 : 30}
            fluid={alone}
            tone={delta != null && delta < 0 ? "danger" : "signature"}
            className="sn-stat__spark"
          />
        )}
      </div>
    </div>
  );
}
