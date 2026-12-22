import {
  type HTMLAttributes,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { anchorName, layerHost, supportsAnchor } from "../../utils/anchor";
import { cx } from "../../utils/cx";
import { arrowKey } from "../../utils/direction";
import { type TypeaheadState, typeaheadIndex } from "../../utils/typeahead";
import "./menu-core.css";
import { type MenuScope, type Mode, useFloating } from "./menu-state";

/** Itens focáveis e habilitados da camada, na ordem do DOM (sem submenus, que são portais). */
export function itemsOf(el: HTMLElement): HTMLElement[] {
  return [
    ...el.querySelectorAll<HTMLElement>('[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]'),
  ].filter((n) => n.getAttribute("aria-disabled") !== "true" && n.closest("[data-menu-layer]") === el);
}

export interface MenuLayerProps extends HTMLAttributes<HTMLDivElement> {
  scope: MenuScope;
  mode: Mode;
  slotName: string;
  sub?: boolean;
  labelledBy?: string;
}

/** Camada flutuante do menu: portal em body (ou no diálogo em volta), posição, setas, Esc, Tab e foco inicial. */
export function MenuLayer(props: MenuLayerProps) {
  const { scope } = props;
  if (!scope.open || typeof document === "undefined") return null;
  return createPortal(<LayerBody {...props} />, layerHost(scope.returnRef.current));
}

function LayerBody({
  scope,
  mode,
  slotName,
  sub,
  labelledBy,
  className,
  onKeyDown,
  onFocus,
  style,
  children,
  ...rest
}: MenuLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { layers, focusOpt } = scope;
  // Com anchor positioning + Popover API o CSS posiciona (camada superior, flip automático); "point" (menu de contexto)
  // não tem elemento âncora e fica no JS.
  const [native] = useState(() => supportsAnchor() && mode !== "point" && scope.returnRef.current != null);
  const name = anchorName(scope.contentId);
  const pos = useFloating(ref, scope.source, mode, !native);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const anchor = scope.returnRef.current;
    if (native && anchor) {
      anchor.style.setProperty("anchor-name", name);
      if (!el.matches(":popover-open")) el.showPopover();
    }
    layers.add(el);
    const opt = focusOpt.current;
    if (opt !== "none") {
      const items = itemsOf(el);
      const target = opt === "last" ? items[items.length - 1] : items[0];
      (target ?? el).focus();
    }
    return () => {
      layers.delete(el);
      if (native) anchor?.style.removeProperty("anchor-name");
    };
  }, [layers, focusOpt, native, name, scope.returnRef]);

  const typeahead = useRef<TypeaheadState>({ text: "", at: 0 });
  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented) return;
    const el = ref.current;
    if (!el) return;
    const items = itemsOf(el);
    const n = items.length;
    const cur = items.indexOf(document.activeElement as HTMLElement);
    let handled = true;
    // A camada abre num portal: a direção que vale para as setas é a do gatilho.
    switch (arrowKey(e.key, scope.returnRef.current ?? el)) {
      case "ArrowDown":
        items[cur < 0 ? 0 : (cur + 1) % n]?.focus();
        break;
      case "ArrowUp":
        items[cur < 0 ? n - 1 : (cur - 1 + n) % n]?.focus();
        break;
      case "Home":
        items[0]?.focus();
        break;
      case "End":
        items[n - 1]?.focus();
        break;
      case "Escape":
        scope.setOpen(false, { restore: true });
        break;
      case "Tab":
        scope.closeAll(true);
        break;
      case "ArrowLeft":
        if (sub) scope.setOpen(false, { restore: true });
        else if (scope.nav) scope.nav(-1, true);
        else handled = false;
        break;
      case "ArrowRight":
        if (!sub && scope.nav) scope.nav(1, true);
        else handled = false;
        break;
      default: {
        if (e.ctrlKey || e.metaKey || e.altKey) {
          handled = false;
          break;
        }
        const i = typeaheadIndex(
          items.map((n) => n.textContent ?? ""),
          cur,
          typeahead.current,
          e.key,
        );
        if (e.key.length === 1 && e.key !== " ") items[i]?.focus();
        else handled = false;
      }
    }
    if (handled) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  // Foco em um submenu aberto: fecha os irmãos abertos (exceto o gatilho que recebeu o foco).
  const onFocusIn = (e: ReactFocusEvent<HTMLDivElement>) => {
    onFocus?.(e);
    const el = ref.current;
    const t = e.target as HTMLElement;
    if (!el || t.closest("[data-menu-layer]") !== el) return;
    const except = t.matches("[data-sub-trigger]") ? t : null;
    for (const s of scope.subs.values()) if (s.isOpen() && s.trigger() !== except) s.close();
  };

  return (
    <div
      ref={ref}
      role="menu"
      tabIndex={-1}
      id={scope.contentId}
      data-menu-layer=""
      data-slot={slotName}
      aria-labelledby={labelledBy}
      {...rest}
      className={cx(className)}
      popover={native ? "manual" : undefined}
      data-anchor={native ? mode : undefined}
      style={native ? { ...style, positionAnchor: name } : { ...style, top: pos.top, left: pos.left }}
      onKeyDown={onKey}
      onFocus={onFocusIn}
    >
      {children}
    </div>
  );
}
