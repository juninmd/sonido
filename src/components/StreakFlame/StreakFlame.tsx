import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./StreakFlame.css";

export interface StreakFlameProps {
  /** Dias consecutivos. */
  count: number;
  /** Últimos sete dias, do mais antigo ao mais recente; `true` = dia estudado. */
  days?: boolean[];
  variant?: "default" | "compact";
  /** Linha de apoio abaixo da contagem. */
  caption?: string;
  className?: string;
}

/**
 * Sequência de estudo (LearningStreakDisplay do pobre-lingo): chama, contagem de dias e a moldura
 * dos últimos sete dias. O texto vem de `useSonido().messages.dayStreak`.
 */
export function StreakFlame({ count, days, variant = "default", caption, className }: StreakFlameProps) {
  const { messages } = useSonido();
  const label = `${messages.dayStreak(count)}${caption ? `: ${caption}` : ""}`;

  return (
    <div className={cx("sn-streak", `sn-streak--${variant}`, className)} role="group" aria-label={label}>
      <span className="sn-streak__flame" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d="M13 2c.4 3.2-1.2 4.4-2.6 6.1C8.8 10.2 7 11.6 7 14a5 5 0 0 0 10 .3c0-1.7-.6-3.3-1.6-4.8.2 1.6-.4 2.7-1.2 3.3.3-3.7-1-6.7-1.2-10.8Z" />
        </svg>
      </span>
      <span className="sn-streak__meta">
        <strong className="sn-streak__count">{messages.dayStreak(count)}</strong>
        {caption && <span className="sn-streak__caption">{caption}</span>}
      </span>
      {days && days.length > 0 && (
        <span className="sn-streak__days" aria-hidden="true">
          {days.slice(-7).map((on, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: sete marcas fixas
            <span key={index} className="sn-streak__day" data-on={on || undefined} />
          ))}
        </span>
      )}
    </div>
  );
}
