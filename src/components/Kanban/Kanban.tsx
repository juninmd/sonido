import { type HTMLAttributes, type ReactNode, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./Kanban.css";

export interface KanbanCard {
  id: string;
  /** `id` da coluna em que está. */
  column: string;
  title: string;
  /** Detalhes abaixo do título. */
  meta?: ReactNode;
}

export interface KanbanProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Nome do quadro. */
  label: string;
  columns: { id: string; title: string }[];
  cards: KanbanCard[];
  /** Pedido de mudança de coluna; atualize `cards` em resposta. */
  onMove: (cardId: string, column: string) => void;
}

/** Quadro de tarefas em colunas. Arraste o cartão ou use "Mover para", que funciona no teclado e no toque. */
export function Kanban({ label, columns, cards, onMove, className, ...rest }: KanbanProps) {
  const { messages } = useSonido();
  const [dragging, setDragging] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const [announce, setAnnounce] = useState("");
  const refocus = useRef<{ id: string; column: string }>(undefined);

  const move = (card: KanbanCard, column: string) => {
    if (card.column === column) return;
    onMove(card.id, column);
    setAnnounce(`${card.title}: ${columns.find((c) => c.id === column)?.title ?? column}`);
  };
  const stop = () => {
    setDragging(null);
    setOver(null);
  };

  return (
    <div
      data-slot="kanban"
      role="region"
      aria-label={label}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: região rolável precisa de foco para rolar com o teclado (WCAG 2.1.1)
      tabIndex={0}
      className={cx("sn-kanban", className)}
      {...rest}
    >
      {columns.map((column) => {
        const list = cards.filter((c) => c.column === column.id);
        return (
          <section
            key={column.id}
            className={cx("sn-kanban__column", over === column.id && "sn-kanban__column--over")}
            aria-label={column.title}
            onDragOver={(e) => {
              if (!dragging) return;
              e.preventDefault();
              setOver(column.id);
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(null);
            }}
            onDrop={(e) => {
              e.preventDefault();
              const card = cards.find((c) => c.id === dragging);
              if (card) move(card, column.id);
              stop();
            }}
          >
            <h3 className="sn-kanban__title">
              {column.title} <span className="sn-kanban__count">{list.length}</span>
            </h3>
            <ul className="sn-kanban__list">
              {list.map((card) => (
                <li
                  key={card.id}
                  className="sn-kanban__card"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer?.setData("text/plain", card.title);
                    setDragging(card.id);
                  }}
                  onDragEnd={stop}
                >
                  <span>{card.title}</span>
                  {card.meta}
                  <select
                    className="sn-kanban__move"
                    aria-label={`${messages.moveTo}: ${card.title}`}
                    value={card.column}
                    ref={(el) => {
                      const next = refocus.current;
                      if (!el || next?.id !== card.id || next.column !== card.column) return;
                      refocus.current = undefined;
                      el.focus();
                    }}
                    onChange={(e) => {
                      refocus.current = { id: card.id, column: e.target.value };
                      move(card, e.target.value);
                    }}
                  >
                    {columns.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <span className="sn-visually-hidden" role="status">
        {announce}
      </span>
    </div>
  );
}
