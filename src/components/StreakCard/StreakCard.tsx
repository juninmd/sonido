import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./StreakCard.css";

export interface StreakDay {
  /** Rótulo curto, ex.: "seg". */
  label: string;
  done: boolean;
}

export interface StreakCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  /** Dias seguidos até hoje. */
  streak: number;
  /** A semana mostrada, em ordem. */
  days: StreakDay[];
}

/** Sequência de dias cumpridos, com a semana marcada. */
export function StreakCard({ title, streak, days, className, ...rest }: StreakCardProps) {
  const { messages } = useSonido();
  return (
    <section data-slot="streak-card" className={cx("sn-streak", className)} aria-label={title} {...rest}>
      <p className="sn-streak__title">{title}</p>
      <p className="sn-streak__count">{messages.streakDays(streak)}</p>
      <ul className="sn-streak__week">
        {days.map((d, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: dias em ordem fixa, rótulos podem se repetir
          <li key={`${d.label}-${i}`} className={cx("sn-streak__day", d.done && "sn-streak__day--done")}>
            <span aria-hidden="true">{d.done ? "✓" : ""}</span>
            {d.label}
            <span className="sn-visually-hidden">: {d.done ? messages.done : messages.pending}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
