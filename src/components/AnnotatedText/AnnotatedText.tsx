import { type HTMLAttributes, type ReactNode, useState } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { Popover } from "../Popover";
import { useSonido } from "../SonidoProvider";
import "./AnnotatedText.css";

export interface AnnotatedToken {
  /** Texto do token, incluindo o espaço que o separa do próximo. */
  text: string;
  /** Com `id`, o token vira palavra clicável. */
  id?: string;
}

export interface AnnotatedTextProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  tokens: AnnotatedToken[];
  label: string;
  onWordClick?: (id: string) => void;
  /** Conteúdo do painel ancorado na palavra ativa. */
  renderPanel?: (id: string) => ReactNode;
  className?: string;
}

/**
 * Texto com palavras interativas (InteractiveText do pobre-lingo): cada token com `id` abre um
 * único popover ancorado, em vez de um por palavra. Sem `renderPanel`, só dispara `onWordClick`.
 */
export function AnnotatedText({ tokens, label, onWordClick, renderPanel, className, ...rest }: AnnotatedTextProps) {
  const { messages } = useSonido();
  const [active, setActive] = useState<string | null>(null);

  return (
    <div data-slot="annotated-text" {...rest} className={cx("sn-annotated", className)} role="group" aria-label={label}>
      {tokens.map((token, index) => {
        const id = token.id;
        if (!id || (!onWordClick && !renderPanel)) {
          // biome-ignore lint/suspicious/noArrayIndexKey: tokens não têm id próprio
          return <span key={index}>{token.text}</span>;
        }
        if (id !== active || !renderPanel) {
          return (
            <button
              // biome-ignore lint/suspicious/noArrayIndexKey: tokens não têm id próprio
              key={index}
              type="button"
              className="sn-annotated__word"
              onClick={() => {
                setActive(id);
                onWordClick?.(id);
              }}
            >
              {token.text}
            </button>
          );
        }
        return (
          <Popover
            // biome-ignore lint/suspicious/noArrayIndexKey: tokens não têm id próprio
            key={index}
            label={token.text.trim()}
            open
            onOpenChange={(open) => {
              if (!open) setActive(null);
            }}
            trigger={(props) => (
              <button type="button" {...props} className="sn-annotated__word" aria-pressed="true">
                {token.text}
              </button>
            )}
          >
            {(close) => (
              <div className="sn-annotated__panel">
                {renderPanel(id)}
                <Button variant="ghost" size="xs" onClick={close}>
                  {messages.close}
                </Button>
              </div>
            )}
          </Popover>
        );
      })}
    </div>
  );
}
