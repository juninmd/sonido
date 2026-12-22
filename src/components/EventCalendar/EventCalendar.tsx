import { type HTMLAttributes, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import { parseTyped } from "../TimePicker/time-utils";
import "./EventCalendar.css";

export interface CalendarEvent {
  id: string;
  /** Dia, `AAAA-MM-DD`. */
  date: string;
  title: string;
  /** Hora ou período, ex.: "14:00" ou "14:00 – 15:30". A lista do dia segue esta ordem; sem hora vem antes. */
  time?: string;
}

export interface EventCalendarProps extends HTMLAttributes<HTMLElement> {
  events: CalendarEvent[];
  /** Mês mostrado de início, `AAAA-MM`. */
  defaultMonth: string;
}

/** Minutos do início: "9h", "14:00 – 15:30", "2 pm". Sem hora fica no topo (dia todo); texto livre, no fim. */
function startOf(time: string | undefined, locale: string): number {
  if (!time?.trim()) return -1;
  const [start] = time.split(/\s*[-–—]\s*|\s+(?:às|até|a|to)\s+/);
  return (
    parseTyped(
      start.replace(/^(\d{1,2})\s?h(\d{2})?$/i, (_, h, m) => `${h}:${m ?? "00"}`),
      locale,
    ) ?? Infinity
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Mês com os compromissos marcados; o dia escolhido lista os seus logo abaixo, por hora. */
export function EventCalendar({ events, defaultMonth, className, ...rest }: EventCalendarProps) {
  const { locale, messages } = useSonido();
  const [month, setMonth] = useState(defaultMonth);
  const [picked, setPicked] = useState<string | null>(null);
  const [year, number] = month.split("-").map(Number) as [number, number];
  const first = new Date(Date.UTC(year, number - 1, 1));
  const total = new Date(Date.UTC(year, number, 0)).getUTCDate();
  const offset = first.getUTCDay();
  const cells = Array.from({ length: Math.ceil((offset + total) / 7) * 7 }, (_, i) => {
    const day = i - offset + 1;
    return day >= 1 && day <= total ? `${month}-${pad(day)}` : null;
  });
  const format = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" });
  const title = format({ month: "long", year: "numeric" }).format(first);
  const shift = (by: number) => {
    const next = new Date(Date.UTC(year, number - 1 + by, 1));
    setMonth(`${next.getUTCFullYear()}-${pad(next.getUTCMonth() + 1)}`);
    setPicked(null);
  };
  const onDay = events
    .filter((e) => e.date === picked)
    .map((e) => ({ e, at: startOf(e.time, locale) }))
    .sort((a, b) => (a.at === b.at ? 0 : a.at - b.at))
    .map(({ e }) => e);
  return (
    <section data-slot="event-calendar" className={cx("sn-events", className)} aria-label={title} {...rest}>
      <header className="sn-events__head">
        <button type="button" aria-label={messages.previous} onClick={() => shift(-1)}>
          ‹
        </button>
        <strong aria-live="polite">{title}</strong>
        <button type="button" aria-label={messages.next} onClick={() => shift(1)}>
          ›
        </button>
      </header>
      {/* 1º de março de 2026 é um domingo: serve de base para os nomes dos dias. */}
      <div className="sn-events__weekdays" aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) =>
          format({ weekday: "short" }).format(new Date(Date.UTC(2026, 2, 1 + i))),
        ).map((name) => (
          <span key={name}>{name.replace(".", "")}</span>
        ))}
      </div>
      <ul className="sn-events__grid">
        {cells.map((date, i) => {
          // biome-ignore lint/suspicious/noArrayIndexKey: casas vazias da grade, sem identidade
          if (!date) return <li key={`blank-${i}`} aria-hidden="true" />;
          const count = events.filter((e) => e.date === date).length;
          const when = format({ day: "numeric", month: "long" }).format(new Date(`${date}T00:00:00Z`));
          return (
            <li key={date}>
              <button
                type="button"
                className={cx("sn-events__day", count > 0 && "sn-events__day--busy")}
                aria-pressed={picked === date}
                aria-label={count > 0 ? `${when}, ${messages.eventCount(count)}` : when}
                onClick={() => setPicked(date)}
              >
                {Number(date.slice(8))}
              </button>
            </li>
          );
        })}
      </ul>
      {picked && (
        <ul className="sn-events__list" aria-live="polite">
          {onDay.length === 0 && <li>{messages.eventCount(0)}</li>}
          {onDay.map((e) => (
            <li key={e.id}>
              {e.time && <time>{e.time}</time>} {e.title}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
