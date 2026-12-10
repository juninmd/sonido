import { type HTMLAttributes, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./UptimeBar.css";

export type UptimeStatus = "ok" | "degraded" | "down" | "nodata";

export interface UptimeDay {
  label: string;
  status: UptimeStatus;
}

export interface UptimeBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Nome do serviço. */
  label: string;
  days: UptimeDay[];
}

/** Histórico de disponibilidade de um serviço, um traço por dia, com o percentual do período. */
export function UptimeBar({ label, days, className, ...rest }: UptimeBarProps) {
  const { locale, messages } = useSonido();
  const [active, setActive] = useState<number | null>(null);
  const measured = days.filter((d) => d.status !== "nodata");
  const ok = measured.filter((d) => d.status === "ok").length;
  const share = measured.length
    ? new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }).format(ok / measured.length)
    : messages.uptime.nodata;
  const bad = days.filter((d) => d.status === "down" || d.status === "degraded");
  const shown = active === null ? undefined : days[active];
  return (
    <div data-slot="uptime-bar" className={cx("sn-uptime", className)} {...rest}>
      <p className="sn-uptime__head">
        <strong>{label}</strong>
        <span>{shown ? `${shown.label}: ${messages.uptime[shown.status]}` : share}</span>
      </p>
      <div className="sn-uptime__bars" aria-hidden="true" onPointerLeave={() => setActive(null)}>
        {days.map((d, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: posições fixas no tempo
            key={`${d.label}-${i}`}
            className={`sn-uptime__day sn-uptime__day--${d.status}`}
            onPointerEnter={() => setActive(i)}
          />
        ))}
      </div>
      {bad.length > 0 && (
        // A cor sozinha não conta a história: os dias com problema também vêm em texto.
        <ul className="sn-visually-hidden">
          {bad.map((d, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: rótulos podem se repetir
            <li key={`${d.label}-${i}`}>
              {d.label}: {messages.uptime[d.status]}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
