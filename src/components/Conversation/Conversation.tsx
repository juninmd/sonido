import { type HTMLAttributes, type ReactNode, useEffect, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./Conversation.css";

export interface ConversationProps extends HTMLAttributes<HTMLDivElement> {
  /** Nome da conversa. */
  label: string;
  /** Altura da área rolável. */
  height?: number | string;
  children: ReactNode;
}

const NEAR = 32;

const scrollToEnd = (el: HTMLElement | null) => {
  if (el) el.scrollTop = el.scrollHeight;
};

/** Área de chat que acompanha a resposta enquanto a pessoa está no fim e para de puxar quando ela sobe. */
export function Conversation({ label, height = 360, className, children, ...rest }: ConversationProps) {
  const { messages } = useSonido();
  const view = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const stick = useRef(true);
  const [away, setAway] = useState(false);

  useEffect(() => {
    scrollToEnd(view.current);
    if (typeof ResizeObserver === "undefined" || !content.current) return;
    // Cobre mensagem nova e texto que cresce em streaming.
    const observer = new ResizeObserver(() => {
      if (stick.current) scrollToEnd(view.current);
    });
    observer.observe(content.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div data-slot="conversation" className={cx("sn-conversation", className)} {...rest}>
      <div
        ref={view}
        className="sn-conversation__view"
        style={{ height }}
        role="log"
        aria-label={label}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: região rolável precisa de foco para rolar com o teclado (WCAG 2.1.1)
        tabIndex={0}
        onScroll={(e) => {
          const el = e.currentTarget;
          stick.current = el.scrollHeight - el.scrollTop - el.clientHeight <= NEAR;
          setAway(!stick.current);
        }}
      >
        <div ref={content} className="sn-conversation__content">
          {children}
        </div>
      </div>
      {away && (
        <button
          type="button"
          className="sn-conversation__end"
          onClick={() => {
            stick.current = true;
            setAway(false);
            scrollToEnd(view.current);
          }}
        >
          ↓ {messages.scrollToLatest}
        </button>
      )}
    </div>
  );
}
