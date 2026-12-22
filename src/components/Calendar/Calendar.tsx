import { type HTMLAttributes, type KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./Calendar.css";

/** Intervalo de datas. `end` fica `null` enquanto só o primeiro clique foi dado. */
export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface CalendarProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "autoFocus" | "className"> {
  /** Data escolhida (modo de data única). */
  value?: Date | null;
  onChange?: (date: Date) => void;
  /** Liga o modo intervalo: o 1º clique define o início, o 2º o fim (invertido se vier antes). */
  range?: DateRange;
  /** Chamado a cada clique no modo intervalo; com `end: null` o intervalo ainda está aberto. */
  onRangeChange?: (range: DateRange) => void;
  min?: Date;
  max?: Date;
  /** Desabilita dias específicos (feriados, fins de semana...). */
  isDisabled?: (date: Date) => boolean;
  /** Primeiro dia da semana: 0 = domingo (padrão no Brasil), 1 = segunda. */
  weekStartsOn?: 0 | 1;
  /** Marca o dia ativo com `data-autofocus` para o `Popover` focar ao abrir. */
  autoFocus?: boolean;
  className?: string;
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => {
  const t = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
  return new Date(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), last));
};
const same = (a: Date | null, b: Date) =>
  !!a && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const key = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const parseKey = (k: string) => {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d);
};
/** Limite de busca por dia habilitado: cobre um ano de dias desabilitados seguidos. */
const MAX_SPAN = 366;

/** Calendário mensal acessível: setas, Home/End e PageUp/PageDown navegam. */
export function Calendar({
  value = null,
  onChange,
  range,
  onRangeChange,
  min,
  max,
  isDisabled,
  weekStartsOn = 0,
  autoFocus,
  className,
  ...rest
}: CalendarProps) {
  const { locale, messages } = useSonido();
  const chosen = range ? range.start : value;
  const [focus, setFocus] = useState(() => {
    const d = startOfDay(chosen ?? new Date());
    if (min && d < startOfDay(min)) return startOfDay(min);
    return max && d > startOfDay(max) ? startOfDay(max) : d;
  });
  const grid = useRef<HTMLTableElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (!moved.current) return;
    grid.current?.querySelector<HTMLButtonElement>(`[data-day="${key(focus)}"]`)?.focus();
  }, [focus]);

  // Valor trocado por fora leva o calendário ao mês dele, sem roubar o foco.
  const chosenKey = chosen ? key(chosen) : null;
  useEffect(() => {
    if (!chosenKey) return;
    moved.current = false;
    setFocus((f) => (key(f) === chosenKey ? f : parseKey(chosenKey)));
  }, [chosenKey]);

  const off = (d: Date) =>
    (!!min && d < startOfDay(min)) || (!!max && d > startOfDay(max)) || (isDisabled?.(d) ?? false);

  const weeks = useMemo(() => {
    const first = new Date(focus.getFullYear(), focus.getMonth(), 1);
    const start = addDays(first, -((first.getDay() - weekStartsOn + 7) % 7));
    return Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, i) => addDays(start, w * 7 + i)));
  }, [focus, weekStartsOn]);

  // O dia que recebe o Tab: botão desabilitado não recebe foco, então cai no primeiro dia livre do mês.
  const inMonth = weeks.flat().filter((d) => d.getMonth() === focus.getMonth());
  const tabStop = off(focus) ? inMonth.find((d) => !off(d)) : focus;

  const weekdays = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(locale, { weekday: "short" });
    const long = new Intl.DateTimeFormat(locale, { weekday: "long" });
    return weeks[0].map((d) => ({ short: fmt.format(d).replace(".", ""), long: long.format(d) }));
  }, [weeks, locale]);

  const raw = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(focus);
  const title = raw.charAt(0).toLocaleUpperCase(locale) + raw.slice(1);
  const dayLabel = new Intl.DateTimeFormat(locale, { dateStyle: "full" });
  const today = startOfDay(new Date());

  const lo = range?.start && range.end && range.end < range.start ? range.end : range?.start;
  const hi = range?.start && range.end && range.end < range.start ? range.start : range?.end;
  const pick = (d: Date) => {
    if (!range) return onChange?.(d);
    const open = range.start && !range.end;
    if (!open || !range.start) return onRangeChange?.({ start: d, end: null });
    onRangeChange?.(d < range.start ? { start: d, end: range.start } : { start: range.start, end: d });
  };

  const go = (d: Date) => {
    moved.current = true;
    setFocus(d);
  };

  // Os botões de mês mantêm o foco: levá-lo ao dia faria o próximo Enter escolher uma data.
  const turn = (n: 1 | -1) => {
    moved.current = false;
    setFocus(addMonths(focus, n));
  };

  // Procura o dia habilitado a partir de `from`, andando `dir` dias, até `span` dias. Sem nenhum, o foco não sai.
  const seek = (from: Date, dir: 1 | -1, span: number) => {
    for (let i = 0; i <= span; i++) {
      const d = addDays(from, dir * i);
      if (!off(d)) return d;
    }
    return null;
  };

  const onKey = (e: KeyboardEvent<HTMLTableElement>) => {
    // A base é o dia que tem o foco de fato, que pode ser diferente de `focus` após um Tab.
    const cur = (e.target as HTMLElement).dataset.day;
    const from = cur ? parseKey(cur) : focus;
    const wk = (from.getDay() - weekStartsOn + 7) % 7;
    const moves: Record<string, [Date, 1 | -1, number]> = {
      ArrowLeft: [addDays(from, -1), -1, MAX_SPAN],
      ArrowRight: [addDays(from, 1), 1, MAX_SPAN],
      ArrowUp: [addDays(from, -7), -1, MAX_SPAN],
      ArrowDown: [addDays(from, 7), 1, MAX_SPAN],
      Home: [addDays(from, -wk), 1, 6],
      End: [addDays(from, 6 - wk), -1, 6],
      PageUp: [addMonths(from, e.shiftKey ? -12 : -1), -1, MAX_SPAN],
      PageDown: [addMonths(from, e.shiftKey ? 12 : 1), 1, MAX_SPAN],
    };
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const k = rtl && e.key === "ArrowLeft" ? "ArrowRight" : rtl && e.key === "ArrowRight" ? "ArrowLeft" : e.key;
    const move = moves[k];
    if (!move) return;
    e.preventDefault();
    const [target, dir, span] = move;
    const next = seek(target, dir, span);
    if (next) go(next);
  };

  return (
    <div data-slot="calendar" {...rest} className={cx("sn-calendar", className)}>
      <div className="sn-calendar__head">
        <button type="button" className="sn-calendar__nav" aria-label={messages.previousMonth} onClick={() => turn(-1)}>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
            <path d="m15 6-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
        <h2 className="sn-calendar__title" aria-live="polite">
          {title}
        </h2>
        <button type="button" className="sn-calendar__nav" aria-label={messages.nextMonth} onClick={() => turn(1)}>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
            <path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <table ref={grid} aria-label={title} className="sn-calendar__grid" onKeyDown={onKey}>
        <thead>
          <tr>
            {weekdays.map((w) => (
              <th key={w.long} scope="col" abbr={w.long}>
                {w.short}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={key(week[0])}>
              {week.map((d) => {
                const outside = d.getMonth() !== focus.getMonth();
                const disabled = off(d);
                const edge = range ? same(lo ?? null, d) || same(hi ?? null, d) : false;
                const inside = !!lo && !!hi && d > startOfDay(lo) && d < startOfDay(hi);
                const sel = range ? edge : same(value, d);
                return (
                  <td key={key(d)}>
                    <button
                      type="button"
                      data-day={key(d)}
                      tabIndex={tabStop && same(tabStop, d) ? 0 : -1}
                      aria-label={dayLabel.format(d)}
                      aria-current={same(today, d) ? "date" : undefined}
                      aria-pressed={sel || inside}
                      data-autofocus={autoFocus && tabStop && same(tabStop, d) ? "" : undefined}
                      disabled={disabled}
                      className={cx(
                        "sn-calendar__day",
                        outside && "is-outside",
                        sel && "is-selected",
                        inside && "is-in-range",
                        same(today, d) && "is-today",
                      )}
                      onClick={() => {
                        go(d);
                        pick(d);
                      }}
                    >
                      {d.getDate()}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
