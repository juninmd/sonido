import { type HTMLAttributes, type ReactNode, useState } from "react";
import { cx } from "../../utils/cx";
import "./ExpandGallery.css";

export interface ExpandGalleryItem {
  title: string;
  /** Texto que aparece no painel aberto. */
  description?: string;
  /** Imagem do painel. */
  src?: string;
  /** Conteúdo no lugar da imagem. */
  media?: ReactNode;
}

export interface ExpandGalleryProps extends HTMLAttributes<HTMLUListElement> {
  items: ExpandGalleryItem[];
  /** Painel aberto no começo. */
  defaultIndex?: number;
}

/** Painéis lado a lado em que o escolhido se abre. No celular empilha na vertical. */
export function ExpandGallery({ items, defaultIndex = 0, className, ...rest }: ExpandGalleryProps) {
  const [open, setOpen] = useState(defaultIndex);
  return (
    <ul data-slot="expand-gallery" className={cx("sn-expand", className)} {...rest}>
      {items.map((item, i) => (
        <li key={item.title} className={cx("sn-expand__item", i === open && "sn-expand__item--open")}>
          <button
            type="button"
            className="sn-expand__button"
            aria-expanded={i === open}
            onClick={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setOpen(i);
            }}
          >
            {item.media ?? (item.src && <img className="sn-expand__image" src={item.src} alt="" loading="lazy" />)}
            <span className="sn-expand__caption">
              <span className="sn-expand__title">{item.title}</span>
              {item.description && <span className="sn-expand__text">{item.description}</span>}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
