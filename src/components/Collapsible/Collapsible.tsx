import { type ButtonHTMLAttributes, createContext, type HTMLAttributes, useContext, useId, useState } from "react";
import { cx } from "../../utils/cx";
import "./Collapsible.css";

interface CollapsibleCtx {
  open: boolean;
  disabled: boolean;
  toggle: () => void;
  triggerId: string;
  contentId: string;
}

const Ctx = createContext<CollapsibleCtx>({
  open: false,
  disabled: false,
  toggle: () => {},
  triggerId: "",
  contentId: "",
});

export interface CollapsibleProps extends HTMLAttributes<HTMLDivElement> {
  /** Controlado: passe `open` e `onOpenChange`. Sem `open`, o estado fica interno. */
  open?: boolean;
  /** Valor inicial no modo não controlado. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
}

/** Seção que mostra ou esconde um conteúdo. Monte `CollapsibleTrigger` e `CollapsibleContent` dentro. */
function CollapsibleRoot({
  open,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  className,
  children,
  ...rest
}: CollapsibleProps) {
  const auto = useId();
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  const setOpen = (next: boolean) => {
    if (open === undefined) setInner(next);
    onOpenChange?.(next);
  };
  return (
    <Ctx.Provider
      value={{
        open: isOpen,
        disabled,
        toggle: () => setOpen(!isOpen),
        triggerId: `${auto}-trigger`,
        contentId: `${auto}-content`,
      }}
    >
      <div
        data-slot="collapsible"
        data-state={isOpen ? "open" : "closed"}
        data-disabled={disabled || undefined}
        className={cx("sn-collapsible", className)}
        {...rest}
      >
        {children}
      </div>
    </Ctx.Provider>
  );
}

export type CollapsibleTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;

/** Botão que abre e fecha o conteúdo. Repassa `aria-expanded` e `aria-controls` automaticamente. */
export function CollapsibleTrigger({ onClick, className, ...rest }: CollapsibleTriggerProps) {
  const ctx = useContext(Ctx);
  return (
    <button
      type="button"
      data-slot="collapsible-trigger"
      data-state={ctx.open ? "open" : "closed"}
      id={ctx.triggerId}
      aria-expanded={ctx.open}
      aria-controls={ctx.contentId}
      disabled={ctx.disabled}
      className={cx("sn-collapsible__trigger", className)}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) ctx.toggle();
      }}
      {...rest}
    />
  );
}

export type CollapsibleContentProps = HTMLAttributes<HTMLDivElement>;

/** Conteúdo escondível. Fica no DOM com `hidden` quando fechado. */
export function CollapsibleContent({ className, ...rest }: CollapsibleContentProps) {
  const ctx = useContext(Ctx);
  return (
    <div
      data-slot="collapsible-content"
      data-state={ctx.open ? "open" : "closed"}
      id={ctx.contentId}
      hidden={!ctx.open}
      className={cx("sn-collapsible__content", className)}
      {...rest}
    />
  );
}

/** Partes: `Collapsible.Trigger` e `Collapsible.Content` (também exportadas como `CollapsibleTrigger` e `CollapsibleContent`). */
export const Collapsible = /* @__PURE__ */ Object.assign(CollapsibleRoot, {
  Trigger: CollapsibleTrigger,
  Content: CollapsibleContent,
});
