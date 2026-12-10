import { type HTMLAttributes, type ReactNode, useId } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./ApprovalCard.css";

export type ApprovalDecision = "allow" | "always" | "deny";

export interface ApprovalCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** O que o assistente quer fazer. */
  title: ReactNode;
  /** Comando, destino ou diferença, para a pessoa conferir antes de decidir. */
  detail?: string;
  /** Resposta já dada: troca os botões pelo resultado. */
  decision?: ApprovalDecision;
  onDecide: (decision: ApprovalDecision) => void;
  /** Mostra "Sempre permitir". */
  allowAlways?: boolean;
}

/** Pedido de permissão de um assistente de IA antes de executar uma ação. */
export function ApprovalCard({
  title,
  detail,
  decision,
  onDecide,
  allowAlways,
  className,
  ...rest
}: ApprovalCardProps) {
  const { messages } = useSonido();
  const id = useId();
  const t = messages.approval;
  return (
    <section data-slot="approval-card" className={cx("sn-approval", className)} aria-labelledby={id} {...rest}>
      <p id={id} className="sn-approval__title">
        {title}
      </p>
      {detail && (
        // biome-ignore lint/a11y/noNoninteractiveTabindex: bloco rolável precisa de foco para rolar com o teclado (WCAG 2.1.1)
        <pre className="sn-approval__detail" tabIndex={0}>
          {detail}
        </pre>
      )}
      <div className="sn-approval__actions" role="status">
        {decision ? (
          <span className="sn-approval__result">{t.result[decision]}</span>
        ) : (
          <>
            <Button size="sm" onClick={() => onDecide("allow")}>
              {t.allow}
            </Button>
            {allowAlways && (
              <Button size="sm" variant="secondary" onClick={() => onDecide("always")}>
                {t.always}
              </Button>
            )}
            <Button size="sm" variant="ghost" onClick={() => onDecide("deny")}>
              {t.deny}
            </Button>
          </>
        )}
      </div>
    </section>
  );
}
