import {
  createContext,
  type HTMLAttributes,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { anchorName, layerHost, supportsAnchor } from "../../utils/anchor";
import { cx } from "../../utils/cx";
import { type Box, type Mode, useFloating, useOpenState } from "../DropdownMenu/menu-core";
import "./HoverCard.css";

export interface HoverCardProps {
  /** Aberto (controlado). */
  open?: boolean;
  /** Aberto ao montar (não controlado). */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Atraso (ms) até abrir com o ponteiro. O foco abre na hora. */
  openDelay?: number;
  /** Atraso (ms) até fechar quando o ponteiro sai. */
  closeDelay?: number;
  children: ReactNode;
}

interface HoverValue {
  open: boolean;
  contentId: string;
  anchorRef: Box<HTMLElement | null>;
  layerRef: Box<HTMLDivElement | null>;
  show: () => void;
  hide: () => void;
  now: (open: boolean) => void;
  cancel: () => void;
}

const HoverCtx = createContext<HoverValue | null>(null);

function useHover(): HoverValue {
  const ctx = useContext(HoverCtx);
  if (!ctx) throw new Error("Peça do HoverCard usada fora de <HoverCard>.");
  return ctx;
}

/** Cartão de pré-visualização que abre com o ponteiro (após atraso) ou com o foco no gatilho. Esc fecha. */
function HoverCardRoot({
  open,
  defaultOpen,
  onOpenChange,
  openDelay = 700,
  closeDelay = 300,
  children,
}: HoverCardProps) {
  const [isOpen, setOpenRaw] = useOpenState(open, defaultOpen, onOpenChange);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const anchorRef = useRef<HTMLElement | null>(null);
  const layerRef = useRef<HTMLDivElement | null>(null);
  const contentId = useId();
  const rawRef = useRef(setOpenRaw);
  rawRef.current = setOpenRaw;

  const cancel = useCallback(() => {
    if (timer.current !== undefined) clearTimeout(timer.current);
    timer.current = undefined;
  }, []);
  const now = useCallback(
    (next: boolean) => {
      cancel();
      rawRef.current(next);
    },
    [cancel],
  );
  const later = useCallback(
    (next: boolean, delay: number) => {
      cancel();
      if (delay <= 0) {
        rawRef.current(next);
        return;
      }
      timer.current = setTimeout(() => {
        timer.current = undefined;
        rawRef.current(next);
      }, delay);
    },
    [cancel],
  );

  useEffect(() => cancel, [cancel]);
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") now(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, now]);

  const value: HoverValue = {
    open: isOpen,
    contentId,
    anchorRef,
    layerRef,
    show: () => later(true, openDelay),
    hide: () => later(false, closeDelay),
    now,
    cancel,
  };
  return <HoverCtx.Provider value={value}>{children}</HoverCtx.Provider>;
}

export type HoverCardTriggerProps = HTMLAttributes<HTMLSpanElement>;

/** Envolve o elemento que dispara o cartão (link, botão). Hover abre após atraso; foco abre na hora. */
function HoverCardTrigger({
  className,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  "aria-describedby": describedBy,
  ...rest
}: HoverCardTriggerProps) {
  const h = useHover();
  const describedIds = [describedBy, h.open ? h.contentId : undefined].filter(Boolean).join(" ") || undefined;
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: invólucro; o foco e o hover vêm do filho focável
    <span
      data-slot="hover-card-trigger"
      {...rest}
      aria-describedby={describedIds}
      ref={(el) => {
        h.anchorRef.current = el;
      }}
      className={cx("sn-hover-card__trigger", className)}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        h.show();
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        h.hide();
      }}
      onFocus={(e) => {
        onFocus?.(e);
        h.now(true);
      }}
      onBlur={(e) => {
        onBlur?.(e);
        const next = e.relatedTarget as Node | null;
        if (next && (h.anchorRef.current?.contains(next) || h.layerRef.current?.contains(next))) return;
        h.now(false);
      }}
    />
  );
}

export interface HoverCardContentProps extends HTMLAttributes<HTMLDivElement> {
  /** Alinhamento em relação ao gatilho. */
  align?: "start" | "center" | "end";
}

/** Conteúdo do cartão, em portal. Fica aberto enquanto o ponteiro estiver sobre ele. */
function HoverCardContent({
  align = "center",
  className,
  onPointerEnter,
  onPointerLeave,
  ...rest
}: HoverCardContentProps) {
  const h = useHover();
  const mode: Mode = align === "start" ? "below-start" : align === "end" ? "below-end" : "below-center";
  const [native] = useState(supportsAnchor);
  const name = anchorName(h.contentId);
  const pos = useFloating(h.layerRef, () => h.anchorRef.current?.getBoundingClientRect() ?? null, mode, !native);
  // anchor positioning + Popover API: camada superior posicionada pelo CSS, sem medir em JS.
  useEffect(() => {
    const layer = h.layerRef.current;
    const anchor = h.anchorRef.current;
    if (!native || !h.open || !layer || !anchor) return;
    anchor.style.setProperty("anchor-name", name);
    if (!layer.matches(":popover-open")) layer.showPopover();
    return () => {
      anchor.style.removeProperty("anchor-name");
    };
  }, [native, h.open, h.layerRef, h.anchorRef, name]);
  if (!h.open || typeof document === "undefined") return null;
  return createPortal(
    <div
      ref={h.layerRef}
      data-slot="hover-card-content"
      id={h.contentId}
      data-state="open"
      {...rest}
      className={cx("sn-hover-card__content", className)}
      popover={native ? "manual" : undefined}
      data-anchor={native ? mode : undefined}
      style={native ? { ...rest.style, positionAnchor: name } : { ...rest.style, top: pos.top, left: pos.left }}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        h.cancel();
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        h.hide();
      }}
    />,
    layerHost(h.anchorRef.current),
  );
}

/** Cartão de pré-visualização: `HoverCard.Trigger` e `HoverCard.Content`. */
export const HoverCard = /* @__PURE__ */ Object.assign(HoverCardRoot, {
  Trigger: HoverCardTrigger,
  Content: HoverCardContent,
});
export { HoverCardContent, HoverCardTrigger };
