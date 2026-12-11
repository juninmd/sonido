import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import "./BottomNav.css";

export interface BottomNavItem {
  id: string;
  label: string;
  icon: ReactNode;
  /** Contagem pendente. */
  badge?: number;
}

export interface BottomNavProps extends Omit<HTMLAttributes<HTMLElement>, "onChange"> {
  /** Nome da navegação. */
  label: string;
  items: BottomNavItem[];
  value: string;
  onChange: (id: string) => void;
}

/** Navegação de rodapé para telas pequenas: de três a cinco destinos, ao alcance do polegar. */
export function BottomNav({ label, items, value, onChange, className, ...rest }: BottomNavProps) {
  return (
    <nav data-slot="bottom-nav" className={cx("sn-bottomnav", className)} aria-label={label} {...rest}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-current={item.id === value ? "page" : undefined}
          onClick={() => onChange(item.id)}
        >
          <span className="sn-bottomnav__icon" aria-hidden="true">
            {item.icon}
          </span>
          {item.label}
          {item.badge ? <span className="sn-bottomnav__badge">{item.badge}</span> : null}
        </button>
      ))}
    </nav>
  );
}
