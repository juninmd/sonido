import { type HTMLAttributes, type ReactNode, useEffect, useRef, useState } from "react";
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
  const [announce, setAnnounce] = useState("");
  const rows = useRef<HTMLUListElement>(null);

  const move = (from: number, to: number) => {
    onReorder(from, to);
    const item = items[from];
    if (item) setAnnounce(messages.movedTo(item.label, to + 1, items.length));
  };

  // Botão que desabilita na ponta (ou some com a linha) derruba o foco no body: devolve ao botão útil mais próximo.
  const refocus = useRef<{ index: number; button: number } | null>(null);
  useEffect(() => {
    const next = refocus.current;
    refocus.current = null;
    if (!next) return;
    const row = rows.current?.children[Math.min(next.index, items.length - 1)];
    const buttons = [...(row?.querySelectorAll<HTMLButtonElement>(".sn-sortable__actions button") ?? [])];
    const wanted = buttons[next.button];
    (wanted?.disabled ? buttons.find((b) => !b.disabled) : wanted)?.focus();
  }, [items]);
  const press = (from: number, to: number) => {
    refocus.current = { index: to, button: to < from ? 0 : 1 };
    move(from, to);
  };

  // Toque e caneta: o HTML5 drag-and-drop não funciona em muitos celulares, então o puxador usa pointer events.
  const rowAt = (x: number, y: number) => {
    const li = document.elementFromPoint(x, y)?.closest<HTMLElement>("li[data-index]");
    return li && rows.current?.contains(li) ? Number(li.dataset.index) : null;
  };

  const drop = (target: number) => {
    if (dragging != null && dragging !== target) move(dragging, target);
    setDragging(null);
  };

  return (
    <>
      <ul ref={rows} data-slot="sortable-list" {...rest} className={cx("sn-sortable", className)} aria-label={label}>
        {items.map((item, index) => (
          <li
            key={item.id}
            className={cx("sn-sortable__row", dragging === index && "sn-sortable__row--dragging")}
            data-index={index}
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
            <span
              className="sn-sortable__grip"
              aria-hidden="true"
              onPointerDown={(e) => {
                if (e.pointerType === "mouse") return;
                e.currentTarget.setPointerCapture(e.pointerId);
                setDragging(index);
              }}
              onPointerUp={(e) => {
                if (e.pointerType === "mouse" || dragging !== index) return;
                const target = rowAt(e.clientX, e.clientY);
                if (target != null) drop(target);
                else setDragging(null);
              }}
              onPointerCancel={() => setDragging(null)}
            >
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
                onClick={() => press(index, index - 1)}
              >
                <span aria-hidden="true">↑</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                aria-label={`${messages.moveDown}: ${item.label}`}
                disabled={index === items.length - 1}
                onClick={() => press(index, index + 1)}
              >
                <span aria-hidden="true">↓</span>
              </Button>
              {onRemove && (
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={`${messages.removeItem}: ${item.label}`}
                  onClick={() => {
                    refocus.current = { index, button: 2 };
                    onRemove(item.id);
                  }}
                >
                  <span aria-hidden="true">×</span>
                </Button>
              )}
            </span>
          </li>
        ))}
      </ul>
      <div className="sn-visually-hidden" role="status" aria-live="polite">
        {announce}
      </div>
    </>
  );
}
