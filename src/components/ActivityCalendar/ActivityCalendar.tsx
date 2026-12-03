import { type HTMLAttributes, type KeyboardEvent, useMemo, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { quantileThresholds } from "../Heatmap/Heatmap";
import { useSonido } from "../SonidoProvider";
import "./ActivityCalendar.css";

export interface ActivityDay {
  /** Data no formato `YYYY-MM-DD`. */
  date: string;
  value: number;
  /** Texto do tooltip; sem ele, mostra o valor. */
  detail?: string;
}

export interface ActivityCalendarProps extends Omit<HTMLAttributes<HTMLElement>, "onSelect" | "className"> {
  /** Primeiro dia do período (`YYYY-MM-DD`). A grade começa no domingo daquela semana. */
  start: string;
  data: ActivityDay[];
  label: string;
  onSelect: (date: string) => void;
  /** Colunas (semanas). Padrão 53, um ano. */
  weeks?: number;
  className?: string;
}

const pad = (n: number) => String(n).padStart(2, "0");
const toIso = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

function parseIso(value: string): Date | null {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * Um ano em dias (CalendarHeatmap do franca-segura): 53 semanas em colunas, sete dias em linhas.
 * As setas andam um dia, uma semana, e Home/End vão às pontas; cada célula tem valor e data no rótulo.
 */
export function ActivityCalendar({
  start,
  data,
  label,
  onSelect,
  weeks = 53,
  className,
  ...rest
}: ActivityCalendarProps) {
  const { locale } = useSonido();
  const grid = useRef<HTMLDivElement>(null);
  const [focus, setFocus] = useState(0);

  const cells = useMemo(() => {
    const first = parseIso(start);
    if (!first) return [];
    const from = new Date(first);
    from.setDate(from.getDate() - from.getDay());
    const byDate = new Map(data.map((day) => [day.date, day]));
    return Array.from({ length: Math.max(1, weeks) * 7 }, (_, index) => {
      const date = new Date(from);
      date.setDate(from.getDate() + index);
      const iso = toIso(date);
      const day = byDate.get(iso);
      return { iso, date, value: day?.value ?? 0, detail: day?.detail };
    });
  }, [start, data, weeks]);

  const thresholds = useMemo(() => quantileThresholds(data.map((day) => day.value)), [data]);
  const level = (value: number) =>
    value <= 0 ? 0 : Math.min(4, 1 + thresholds.filter((threshold) => value > threshold).length);

  const weekdays = useMemo(() => {
    const format = new Intl.DateTimeFormat(locale, { weekday: "narrow" });
    const base = new Date(2023, 0, 1);
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(base);
      date.setDate(base.getDate() + index);
      return format.format(date);
    });
  }, [locale]);

  const dateFormat = useMemo(
    () => new Intl.DateTimeFormat(locale, { day: "2-digit", month: "short", year: "numeric" }),
    [locale],
  );

  const move = (next: number) => {
    const last = Math.max(0, cells.length - 1);
    const index = Math.max(0, Math.min(last, next));
    setFocus(index);
    grid.current?.querySelector<HTMLElement>(`[data-index="${index}"]`)?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = Math.max(0, cells.length - 1);
    const targets: Record<string, number> = {
      ArrowDown: focus + 1,
      ArrowUp: focus - 1,
      ArrowRight: focus + 7,
      ArrowLeft: focus - 7,
      Home: 0,
      End: last,
    };
    const target = targets[event.key];
    if (target == null) return;
    event.preventDefault();
    move(target);
  };

  if (!cells.length) return null;

  return (
    <figure
      data-slot="activity-calendar"
      {...rest}
      className={cx("sn-activity-calendar", className)}
      aria-label={label}
    >
      <div className="sn-activity-calendar__scroller">
        <div className="sn-activity-calendar__body">
          <div className="sn-activity-calendar__days" aria-hidden="true">
            {weekdays.map((day, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: os sete rótulos são fixos
              <span key={index}>{day}</span>
            ))}
          </div>
          <div ref={grid} className="sn-activity-calendar__grid" role="group" aria-label={label} onKeyDown={onKeyDown}>
            {cells.map((cell, index) => (
              <button
                key={cell.iso}
                type="button"
                className="sn-activity-calendar__cell"
                data-level={level(cell.value)}
                data-index={index}
                tabIndex={index === focus ? 0 : -1}
                title={`${dateFormat.format(cell.date)}: ${cell.detail ?? cell.value}`}
                aria-label={`${dateFormat.format(cell.date)}: ${cell.detail ?? cell.value}`}
                onFocus={() => setFocus(index)}
                onClick={() => onSelect(cell.iso)}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="sn-activity-calendar__legend" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((step) => (
          <span key={step} className="sn-activity-calendar__swatch" data-level={step} />
        ))}
      </div>
    </figure>
  );
}
