import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { DataState } from "../DataState/DataState";
import { useSonido } from "../SonidoProvider";
import "./GanttChart.css";

export interface GanttTask {
  id: string;
  title: string;
  /** Primeiro dia, `AAAA-MM-DD`. */
  start: string;
  /** Último dia (inclusive), `AAAA-MM-DD`. */
  end: string;
  /** Andamento de 0 a 100. */
  progress?: number;
}

export interface GanttChartProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  tasks: GanttTask[];
  /** Título da tabela. */
  label: string;
  /** Dia marcado como "hoje", `AAAA-MM-DD`. */
  today?: string;
  loading?: boolean;
  error?: boolean | ReactNode;
  onRetry?: () => void;
  className?: string;
}

const DAY = 86_400_000;
const at = (iso: string) => Date.parse(`${iso}T00:00:00Z`);

/** Cronograma: uma linha por tarefa, datas escritas e barra do início ao fim. É uma tabela, então o leitor de tela lê as datas. */
export function GanttChart({
  tasks: input,
  label,
  today,
  loading,
  error,
  onRetry,
  className,
  ...rest
}: GanttChartProps) {
  const { locale, messages } = useSonido();
  // Data ausente ou malformada fica de fora em vez de derrubar a formatação.
  const tasks = input.filter((t) => Number.isFinite(at(t.start)) && Number.isFinite(at(t.end)));
  const from = tasks.length ? Math.min(...tasks.map((t) => at(t.start))) : 0;
  const to = (tasks.length ? Math.max(...tasks.map((t) => at(t.end))) : 0) + DAY;
  const span = to - from || DAY;
  const pct = (ms: number) => ((ms - from) / span) * 100;
  const day = new Intl.DateTimeFormat(locale, { day: "2-digit", month: "short", timeZone: "UTC" });
  const now = today ? at(today) + DAY / 2 : Number.NaN;
  const t = messages.schedule;
  return (
    <DataState loading={loading} error={error} onRetry={onRetry} empty={tasks.length === 0}>
      <section data-slot="gantt-chart" className={cx("sn-gantt", className)} aria-label={label} {...rest}>
        <table className="sn-gantt__table">
          <caption className="sn-visually-hidden">{label}</caption>
          <thead>
            <tr>
              <th scope="col">{t.task}</th>
              <th scope="col" className="sn-gantt__axis">
                <span className="sn-visually-hidden">{t.dates}</span>
                <span>{day.format(from)}</span>
                <span>{day.format(to - DAY)}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => {
              const done = task.progress === undefined ? undefined : Math.min(100, Math.max(0, task.progress));
              return (
                <tr key={task.id}>
                  <th scope="row">{task.title}</th>
                  <td>
                    <span className="sn-gantt__dates">
                      {day.format(at(task.start))} – {day.format(at(task.end))}
                      {done !== undefined && ` · ${done}%`}
                    </span>
                    <span className="sn-gantt__track" aria-hidden="true">
                      {now >= from && now <= to && (
                        <span className="sn-gantt__today" style={{ left: `${pct(now)}%` }} />
                      )}
                      <span
                        className="sn-gantt__bar"
                        style={{ left: `${pct(at(task.start))}%`, right: `${100 - pct(at(task.end) + DAY)}%` }}
                      >
                        <span className="sn-gantt__done" style={{ width: `${done ?? 100}%` }} />
                      </span>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </DataState>
  );
}
