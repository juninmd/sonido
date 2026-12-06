import { type HTMLAttributes, useId, useState } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./DecisionInbox.css";

export type DecisionAnswer = "primary" | "secondary";

export interface Decision {
  id: string;
  title: string;
  detail?: string;
  /** Rótulo da resposta principal. */
  primary: string;
  /** Rótulo da resposta secundária. */
  secondary: string;
  /** Começa dobrada. */
  collapsed?: boolean;
}

export interface DecisionInboxProps extends Omit<HTMLAttributes<HTMLElement>, "title" | "onChange"> {
  decisions: Decision[];
  /** Chamado quando alguém escolhe uma resposta. */
  onDecide?: (decision: Decision, answer: DecisionAnswer) => void;
}

/** Decisões abertas com duas respostas rápidas cada; ao responder, a linha confirma e dobra. */
export function DecisionInbox({ decisions, onDecide, className, ...rest }: DecisionInboxProps) {
  const { messages } = useSonido();
  const headingId = useId();
  const [answers, setAnswers] = useState<Record<string, DecisionAnswer>>({});
  const [folded, setFolded] = useState<Set<string>>(
    () => new Set(decisions.filter((d) => d.collapsed).map((d) => d.id)),
  );
  const [announce, setAnnounce] = useState("");
  const openCount = decisions.filter((d) => !answers[d.id]).length;

  const decide = (decision: Decision, answer: DecisionAnswer) => {
    setAnswers((prev) => ({ ...prev, [decision.id]: answer }));
    setFolded((prev) => new Set(prev).add(decision.id));
    setAnnounce(messages.decisionAnswered(decision.title));
    onDecide?.(decision, answer);
  };

  const toggleFold = (id: string) => {
    setFolded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section
      data-slot="decision-inbox"
      aria-labelledby={headingId}
      className={cx("sn-decisioninbox", className)}
      {...rest}
    >
      <h3 id={headingId} className="sn-decisioninbox__title" aria-live="polite">
        {messages.decisionsTitle(openCount)}
      </h3>
      {decisions.length === 0 ? (
        <p className="sn-decisioninbox__empty">{messages.decisionsEmpty}</p>
      ) : (
        <ul className="sn-decisioninbox__list">
          {decisions.map((decision) => {
            const answer = answers[decision.id];
            const isFolded = folded.has(decision.id);
            const answerLabel =
              answer === "primary" ? decision.primary : answer === "secondary" ? decision.secondary : null;
            return (
              <li key={decision.id} className="sn-decisioninbox__row">
                <button
                  type="button"
                  className="sn-decisioninbox__toggle"
                  aria-expanded={!isFolded}
                  aria-label={decision.title}
                  onClick={() => toggleFold(decision.id)}
                >
                  {answerLabel ? (
                    <>
                      <svg
                        viewBox="0 0 24 24"
                        width="16"
                        height="16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                        className="sn-decisioninbox__check"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span className="sn-decisioninbox__foldtitle">{decision.title}</span>
                      <span className="sn-decisioninbox__answer">{answerLabel}</span>
                    </>
                  ) : (
                    <span className="sn-decisioninbox__foldtitle">{decision.title}</span>
                  )}
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                    className={cx("sn-decisioninbox__chevron", !isFolded && "sn-decisioninbox__chevron--open")}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                {!isFolded && (
                  <div className="sn-decisioninbox__body">
                    {decision.detail && <p className="sn-decisioninbox__detail">{decision.detail}</p>}
                    <div className="sn-decisioninbox__actions">
                      <Button type="button" size="sm" variant="secondary" onClick={() => decide(decision, "secondary")}>
                        {decision.secondary}
                      </Button>
                      <Button type="button" size="sm" onClick={() => decide(decision, "primary")}>
                        {decision.primary}
                      </Button>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
      <span className="sn-visually-hidden" role="status">
        {announce}
      </span>
    </section>
  );
}
