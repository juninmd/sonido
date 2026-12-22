import { type HTMLAttributes, type ReactNode, useEffect, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { arrowKey } from "../../utils/direction";
import type { MenuItemProps } from "./menu-items";
import { MenuLayer } from "./menu-layer";
import {
  type FocusOnOpen,
  MenuProvider,
  type MenuScope,
  makeSetOpen,
  type SubEntry,
  useMenuScope,
  useOpenState,
} from "./menu-state";

export interface MenuSubProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
}

/** Submenu: estado próprio, fecha com Esc/ArrowLeft, abre com hover ou ArrowRight. */
export function MenuSub({ open, defaultOpen, onOpenChange, children }: MenuSubProps) {
  const parent = useMenuScope();
  const [isOpen, setOpenRaw] = useOpenState(open, defaultOpen, onOpenChange);
  const returnRef = useRef<HTMLElement | null>(null);
  const focusOpt = useRef<FocusOnOpen>("first");
  const contentId = useId();
  const triggerId = useId();
  const [subs] = useState(() => new Map<object, SubEntry>());
  const key = useRef({});
  const openRef = useRef(isOpen);
  openRef.current = isOpen;
  const rawRef = useRef(setOpenRaw);
  rawRef.current = setOpenRaw;
  const setOpen = makeSetOpen(setOpenRaw, returnRef, focusOpt);

  useEffect(() => {
    const k = key.current;
    parent.subs.set(k, {
      trigger: () => returnRef.current,
      isOpen: () => openRef.current,
      close: () => rawRef.current(false),
    });
    return () => {
      parent.subs.delete(k);
    };
  }, [parent.subs]);

  const scope: MenuScope = {
    block: parent.block,
    slot: parent.slot,
    open: isOpen,
    setOpen,
    closeAll: parent.closeAll,
    returnRef,
    source: () => returnRef.current?.getBoundingClientRect() ?? null,
    layers: parent.layers,
    subs,
    focusOpt,
    contentId,
    triggerId,
  };
  return <MenuProvider value={scope}>{children}</MenuProvider>;
}

/** Gatilho do submenu: abre com hover, ArrowRight, Enter ou Espaço. */
export function MenuSubTrigger({
  inset,
  className,
  onClick,
  onKeyDown,
  onPointerMove,
  children,
  ...rest
}: MenuItemProps) {
  const scope = useMenuScope();
  const b = scope.block;
  return (
    <div
      role="menuitem"
      tabIndex={-1}
      aria-haspopup="menu"
      aria-expanded={scope.open}
      aria-controls={scope.open ? scope.contentId : undefined}
      id={scope.triggerId}
      data-sub-trigger=""
      data-slot={`${scope.slot}-sub-trigger`}
      {...rest}
      ref={(el) => {
        scope.returnRef.current = el;
      }}
      className={cx(`${b}__item`, `${b}__sub-trigger`, inset && `${b}__item--inset`, className)}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented && !scope.open) scope.setOpen(true, { focus: "first" });
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (arrowKey(e.key, e.currentTarget) === "ArrowRight" || e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          scope.setOpen(true, { focus: "first" });
        }
      }}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (!scope.open) scope.setOpen(true, { focus: "none" });
        if (document.activeElement !== e.currentTarget) e.currentTarget.focus();
      }}
    >
      {children}
      <svg className={`${b}__chevron`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M9 6l6 6-6 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function MenuSubContent({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const scope = useMenuScope();
  return (
    <MenuLayer
      scope={scope}
      mode="side"
      slotName={`${scope.slot}-sub-content`}
      sub
      labelledBy={scope.triggerId}
      {...rest}
      className={cx(`${scope.block}__sub-content`, className)}
    />
  );
}
