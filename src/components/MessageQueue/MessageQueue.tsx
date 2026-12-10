import type { HTMLAttributes } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./MessageQueue.css";

export interface QueuedMessage {
  id: string;
  text: string;
}

export interface MessageQueueProps extends HTMLAttributes<HTMLDivElement> {
  /** Mensagens esperando o assistente terminar a resposta atual. */
  items: QueuedMessage[];
  onRemove: (id: string) => void;
}

/** Fila do que a pessoa escreveu enquanto o assistente ainda respondia. */
export function MessageQueue({ items, onRemove, className, ...rest }: MessageQueueProps) {
  const { messages } = useSonido();
  if (items.length === 0) return null;
  return (
    <div data-slot="message-queue" className={cx("sn-queue", className)} {...rest}>
      <p className="sn-queue__title" role="status">
        {messages.queued(items.length)}
      </p>
      <ol className="sn-queue__list">
        {items.map((item) => (
          <li key={item.id}>
            <span>{item.text}</span>
            <button type="button" aria-label={messages.removeFile(item.text)} onClick={() => onRemove(item.id)}>
              ×
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
