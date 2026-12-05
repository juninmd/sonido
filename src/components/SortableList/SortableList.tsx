import { type HTMLAttributes, type ReactNode, useState } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./SortableList.css";

export interface SortableItem {
  id: string;
  label: string;
  /** Informação secundária à direita (duração, tipo, contagem). */
  meta?: ReactNode;
}

export interface SortableListProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  label: string;
  items: SortableItem[];
  /** Recebe as posições de origem e destino. */
  onReorder: (from: number, to: number) => void;
  onRemove?: (id: string) => void;
  className?: string;
}

/**
 * Lista com ordem ajustável (fila do ytm-desktop): arraste uma linha ou use os botões de subir e
 * descer, que também funcionam no teclado. O array é controlado pelo app.
 */
export function SortableList({ label, items, onReorder, onRemove, className, ...rest }: SortableListProps) {
  const { messages } = useSonido();
  const [dragging, setDragging] = useState<number | null>(null);

  const drop = (target: number) => {
    if (dragging != null && dragging !== target) onReorder(dragging, target);
    setDragging(null);
  };

  return (
    <ul data-slot="sortable-list" {...rest} className={cx("sn-sortable", className)} aria-label={label}>
      {items.map((item, index) => (
        <li
          key={item.id}
          className={cx("sn-sortable__row", dragging === index && "sn-sortable__row--dragging")}
          draggable
          onDragStart={(event) => {
            // Firefox só inicia o arraste se algum dado for gravado no dataTransfer.
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData("text/plain", item.id);
            setDragging(index);
          }}
          onDragOver={(event) => event.preventDefault()}
          onDrop={() => drop(index)}
          onDragEnd={() => setDragging(null)}
        >
          <span className="sn-sortable__grip" aria-hidden="true">
            ⋮⋮
          </span>
          <span className="sn-sortable__label">{item.label}</span>
          {item.meta && <span className="sn-sortable__meta">{item.meta}</span>}
          <span className="sn-sortable__actions">
            <Button
              variant="ghost"
              size="sm"
              aria-label={`${messages.moveUp}: ${item.label}`}
              disabled={index === 0}
              onClick={() => onReorder(index, index - 1)}
            >
              <span aria-hidden="true">↑</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              aria-label={`${messages.moveDown}: ${item.label}`}
              disabled={index === items.length - 1}
              onClick={() => onReorder(index, index + 1)}
            >
              <span aria-hidden="true">↓</span>
            </Button>
            {onRemove && (
              <Button
                variant="ghost"
                size="sm"
                aria-label={`${messages.removeItem}: ${item.label}`}
                onClick={() => onRemove(item.id)}
              >
                <span aria-hidden="true">×</span>
              </Button>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
