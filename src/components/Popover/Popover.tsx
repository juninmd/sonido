import { type CSSProperties, type ReactNode, useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { anchorName, layerHost, supportsAnchor } from "../../utils/anchor";
import { cx } from "../../utils/cx";
import { type Placement, usePopoverPosition } from "../../utils/usePopoverPosition";
import { useSonido } from "../SonidoProvider";
import "./Popover.css";

export interface PopoverTriggerProps {
  ref: (el: HTMLElement | null) => void;
  onClick: () => void;
  "aria-haspopup": "dialog";
  "aria-expanded": boolean;
  "aria-controls": string;
}

export interface PopoverProps {
  /** Renderiza o gatilho com ref, handler e ARIA prontos. */
  trigger: (props: PopoverTriggerProps) => ReactNode;
  /** Conteúdo; recebe `close` para fechar de dentro. */
  children: ReactNode | ((close: () => void) => ReactNode);
  /** Nome acessível da camada. */
  label: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: Placement;
  className?: string;
}

/**
 * Camada flutuante ancorada no gatilho: vira quando falta espaço, fecha com Esc
 * ou clique fora e devolve o foco ao gatilho. Montada em `document.body` ou no `<dialog>` em volta.
 */
export function Popover({
  trigger,
  children,
  label,
  open,
  defaultOpen = false,
  onOpenChange,
  placement = "bottom-start",
  className,
}: PopoverProps) {
  const id = useId();
  const { dir } = useSonido();
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  const anchor = useRef<HTMLElement | null>(null);
  const layer = useRef<HTMLDivElement>(null);
  // Navegador com anchor positioning + Popover API: o CSS posiciona na camada superior, sem JS de medição.
  const [native] = useState(supportsAnchor);
  const name = anchorName(id);
  const pos = usePopoverPosition(isOpen && !native, anchor, layer, placement);

  const setOnOpenChange = useRef(onOpenChange);
  useEffect(() => {
    setOnOpenChange.current = onOpenChange;
  }, [onOpenChange]);

  const setOpen = useCallback(
    (next: boolean) => {
      if (open === undefined) setInner(next);
      setOnOpenChange.current?.(next);
      if (!next) anchor.current?.focus();
    },
    [open],
  );
  const close = useCallback(() => setOpen(false), [setOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const el = layer.current;
    if (native && el && !el.matches(":popover-open")) el.showPopover();
    // querySelector com lista devolve o 1º na ordem do DOM, não o 1º da lista.
    const focusable =
      layer.current?.querySelector<HTMLElement>("[data-autofocus]:not([disabled])") ??
      layer.current?.querySelector<HTMLElement>(
        "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
      );
    (focusable ?? layer.current)?.focus();
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!layer.current?.contains(t) && !anchor.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [isOpen, setOpen, native]);

  const node = isOpen ? (
    <div
      data-slot="popover"
      ref={layer}
      id={id}
      role="dialog"
      aria-label={label}
      dir={dir}
      tabIndex={-1}
      popover={native ? "manual" : undefined}
      data-placement={native ? placement : undefined}
      className={cx("sn-popover", `sn-popover--${native ? placement.split("-")[0] : pos.side}`, className)}
      style={native ? ({ positionAnchor: name } as CSSProperties) : { top: pos.top, left: pos.left }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          close();
        }
      }}
    >
      {typeof children === "function" ? children(close) : children}
    </div>
  ) : null;

  return (
    <>
      {trigger({
        ref: (el) => {
          anchor.current = el;
          if (native && el) el.style.setProperty("anchor-name", name);
        },
        onClick: () => setOpen(!isOpen),
        "aria-haspopup": "dialog",
        "aria-expanded": isOpen,
        "aria-controls": id,
      })}
      {node && typeof document !== "undefined" ? createPortal(node, layerHost(anchor.current)) : node}
    </>
  );
}
