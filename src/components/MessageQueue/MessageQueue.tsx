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
  // O status fica sempre no DOM para o leitor de tela anunciar a primeira mensagem.
  const status = (
    <span className="sn-visually-hidden" role="status">
      {items.length > 0 ? messages.queued(items.length) : ""}
    </span>
  );
  if (items.length === 0) return status;
  return (
    <div data-slot="message-queue" className={cx("sn-queue", className)} {...rest}>
      {status}
      <p className="sn-queue__title" aria-hidden="true">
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
