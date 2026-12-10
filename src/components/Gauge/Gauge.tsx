import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { type Tone, toneVar } from "../../utils/tone";
import "./Gauge.css";

export interface GaugeZone {
  /** A partir deste valor vale o tom. */
  from: number;
  tone: Tone;
}

export interface GaugeProps extends HTMLAttributes<HTMLDivElement> {
  /** Nome do que está sendo medido. */
  label: string;
  value: number;
  min?: number;
  max?: number;
  /** Formata o número do centro. */
  format?: (n: number) => string;
  /** Faixas que trocam a cor conforme o valor, ex.: alerta acima de 80. */
  zones?: GaugeZone[];
  tone?: Tone;
}

const ARC = "M 10 60 A 50 50 0 0 1 110 60";

/** Medidor em meia-lua para um valor dentro de um intervalo: uso de disco, cota, pontuação. */
export function Gauge({
  label,
  value,
  min = 0,
  max = 100,
  format = String,
  zones = [],
  tone = "accent",
  className,
  ...rest
}: GaugeProps) {
  const safe = Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));
  const share = max > min ? (safe - min) / (max - min) : 0;
  const zone = [...zones].sort((a, b) => b.from - a.from).find((z) => safe >= z.from);
  return (
    <div
      data-slot="gauge"
      role="meter"
      aria-label={label}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={safe}
      aria-valuetext={format(safe)}
      className={cx("sn-gauge", className)}
      {...rest}
    >
      <svg viewBox="0 0 120 68" className="sn-gauge__svg" aria-hidden="true">
        <path d={ARC} className="sn-gauge__track" />
        <path
          d={ARC}
          className="sn-gauge__fill"
          pathLength={100}
          strokeDasharray={`${share * 100} 100`}
          style={{ stroke: toneVar(zone?.tone ?? tone), opacity: share ? 1 : 0 }}
        />
      </svg>
      <span className="sn-gauge__value" aria-hidden="true">
        {format(safe)}
      </span>
      <span className="sn-gauge__label" aria-hidden="true">
        {label}
      </span>
    </div>
  );
}
