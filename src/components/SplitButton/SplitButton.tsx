import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../utils/cx";
import { Button, type ButtonVariant } from "../Button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../DropdownMenu";
import { useSonido } from "../SonidoProvider";
import "./SplitButton.css";

export interface SplitAction {
  id: string;
  label: ReactNode;
  onSelect: () => void;
  disabled?: boolean;
}

export interface SplitButtonProps extends Omit<HTMLAttributes<HTMLDivElement>, "onClick"> {
  /** Texto da ação principal. */
  children: ReactNode;
  onClick: () => void;
  /** Alternativas à ação principal. */
  actions: SplitAction[];
  variant?: Exclude<ButtonVariant, "link">;
  disabled?: boolean;
}

/** Ação principal em um clique, alternativas na seta ao lado. */
export function SplitButton({
  children,
  onClick,
  actions,
  variant = "primary",
  disabled,
  className,
  ...rest
}: SplitButtonProps) {
  const { messages } = useSonido();
  return (
    <div data-slot="split-button" className={cx("sn-split", className)} {...rest}>
      <Button variant={variant} className="sn-split__main" disabled={disabled} onClick={onClick}>
        {children}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger
          className={`sn-button sn-button--${variant} sn-button--md sn-split__more`}
          aria-label={messages.moreOptions}
          disabled={disabled}
        >
          <span aria-hidden="true">▾</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {actions.map((a) => (
            <DropdownMenuItem key={a.id} disabled={a.disabled} onSelect={a.onSelect}>
              {a.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
