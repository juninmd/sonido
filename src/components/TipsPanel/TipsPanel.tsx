import { type HTMLAttributes, type ReactNode, useId, useState } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./TipsPanel.css";

export interface Tip {
  id: string;
  title: string;
  description: ReactNode;
  /** Rótulo do botão da dica. */
  action: string;
  /** Rótulo depois de feita. Padrão: texto interno "Feito". */
  doneLabel?: string;
  /** Ação em destaque (primária). */
  primary?: boolean;
  /** Começa feita. */
  done?: boolean;
  onAction?: () => void;
}

export interface TipsPanelProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  tips: Tip[];
  /** Título do painel. Padrão: texto interno "Dicas". */
  title?: string;
  /** Mostra o botão Fechar no rodapé. */
  onClose?: () => void;
  /** Rótulo do botão Fechar. Padrão: texto interno "Fechar". */
  closeLabel?: string;
}

/** Grade de dicas curtas, uma ação por dica; ao agir, a dica vira concluída. */
export function TipsPanel({ tips, title, onClose, closeLabel, className, ...rest }: TipsPanelProps) {
  const { messages } = useSonido();
  const headingId = useId();
  const [doneIds, setDoneIds] = useState<Set<string>>(() => new Set(tips.filter((t) => t.done).map((t) => t.id)));
  const done = tips.filter((t) => doneIds.has(t.id)).length;

  const act = (tip: Tip) => {
    if (doneIds.has(tip.id)) return;
    setDoneIds((prev) => new Set(prev).add(tip.id));
    tip.onAction?.();
  };

  return (
    <section data-slot="tips-panel" aria-labelledby={headingId} className={cx("sn-tipspanel", className)} {...rest}>
      <header className="sn-tipspanel__head">
        <h3 id={headingId} className="sn-tipspanel__title">
          {title ?? messages.tipsTitle}
        </h3>
        <span className="sn-tipspanel__count" aria-live="polite">
          {messages.tipsCount(done, tips.length)}
        </span>
      </header>
      <ul className="sn-tipspanel__grid">
        {tips.map((tip) => {
          const isDone = doneIds.has(tip.id);
          return (
            <li key={tip.id} className={cx("sn-tipspanel__tip", isDone && "sn-tipspanel__tip--done")}>
              <h4 className="sn-tipspanel__tiptitle">{tip.title}</h4>
              <div className="sn-tipspanel__desc">{tip.description}</div>
              <span className="sn-tipspanel__cta">
                {isDone ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled
                    iconStart={
                      <svg
                        viewBox="0 0 24 24"
                        width="15"
                        height="15"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    }
                  >
                    {tip.doneLabel ?? messages.done}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    variant={tip.primary ? "primary" : "secondary"}
                    onClick={() => act(tip)}
                  >
                    {tip.action}
                  </Button>
                )}
              </span>
            </li>
          );
        })}
      </ul>
      {onClose && (
        <footer className="sn-tipspanel__foot">
          <Button type="button" variant="ghost" size="sm" onClick={onClose}>
            {closeLabel ?? messages.close}
          </Button>
        </footer>
      )}
    </section>
  );
}
