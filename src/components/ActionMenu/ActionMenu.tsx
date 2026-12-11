import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../DropdownMenu";
import "./ActionMenu.css";

export interface ActionMenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Uma linha dizendo o que a ação cria. */
  hint?: string;
  onSelect: () => void;
}

export interface ActionMenuProps extends HTMLAttributes<HTMLDivElement> {
  /** Nome do botão, ex.: "Criar". */
  label: string;
  items: ActionMenuItem[];
}

/** Botão redondo de criar que abre as ações possíveis. Teclado e foco vêm do menu do Sonido. */
export function ActionMenu({ label, items, className, ...rest }: ActionMenuProps) {
  return (
    <div data-slot="action-menu" className={cx("sn-actionmenu", className)} {...rest}>
      <DropdownMenu>
        <DropdownMenuTrigger className="sn-actionmenu__button" aria-label={label}>
          <span aria-hidden="true">+</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {items.map((item) => (
            <DropdownMenuItem key={item.id} onSelect={item.onSelect}>
              <span className="sn-actionmenu__item">
                {item.icon && <span aria-hidden="true">{item.icon}</span>}
                <span>
                  {item.label}
                  {item.hint && <small>{item.hint}</small>}
                </span>
              </span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
