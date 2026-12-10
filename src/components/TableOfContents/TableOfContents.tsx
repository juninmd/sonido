import { type HTMLAttributes, useEffect, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./TableOfContents.css";

export interface TocItem {
  /** `id` do título na página. */
  id: string;
  label: string;
  /** 2 para subseção. */
  level?: 1 | 2;
}

export interface TableOfContentsProps extends HTMLAttributes<HTMLElement> {
  items: TocItem[];
  /** Título do índice. Padrão "Nesta página". */
  title?: string;
}

/** Índice da página que marca a seção visível enquanto a pessoa rola. */
export function TableOfContents({ items, title, className, ...rest }: TableOfContentsProps) {
  const { messages } = useSonido();
  const [active, setActive] = useState(items[0]?.id);
  const ids = items.map((i) => i.id).join("|");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const visible = new Set<string>();
    const list = ids.split("|");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        // A primeira da página entre as visíveis; sem nenhuma, fica a última marcada.
        const first = list.find((id) => visible.has(id));
        if (first) setActive(first);
      },
      { rootMargin: "0px 0px -55% 0px" },
    );
    for (const id of list) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [ids]);

  const heading = title ?? messages.onThisPage;
  return (
    <nav data-slot="table-of-contents" className={cx("sn-toc", className)} aria-label={heading} {...rest}>
      <p className="sn-toc__title">{heading}</p>
      <ul className="sn-toc__list">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={cx("sn-toc__link", item.level === 2 && "sn-toc__link--sub")}
              aria-current={active === item.id ? "location" : undefined}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
