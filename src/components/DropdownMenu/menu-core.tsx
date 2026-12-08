import {
  createContext,
  type HTMLAttributes,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { anchorName, supportsAnchor } from "../../utils/anchor";
import { cx } from "../../utils/cx";
import "./menu-core.css";
import { type TypeaheadState, typeaheadIndex } from "../../utils/typeahead";

/** Núcleo compartilhado por DropdownMenu, ContextMenu e Menubar (não exportado pelo index). */

export type FocusOnOpen = "first" | "last" | "none";
export type Mode = "below-start" | "below-end" | "below-center" | "side" | "point";
export interface Anchor {
  top: number;
  left: number;
  right: number;
  bottom: number;
}
export interface Box<T> {
  current: T;
}
export interface OpenOptions {
  /** Onde o foco cai ao abrir. Padrão: primeiro item. */
  focus?: FocusOnOpen;
  /** Devolve o foco ao gatilho ao fechar. */
  restore?: boolean;
}
export interface SubEntry {
  trigger: () => HTMLElement | null;
  isOpen: () => boolean;
  close: () => void;
}

/** Estado de uma camada de menu (raiz, Menubar.Menu ou submenu) lido pelas peças. */
export interface MenuScope {
  block: string;
  slot: string;
  value?: string;
  open: boolean;
  setOpen: (next: boolean, opts?: OpenOptions) => void;
  /** Fecha a árvore inteira (raiz e submenus). */
  closeAll: (restore?: boolean) => void;
  /** Gatilho: recebe o foco ao fechar e serve de âncora. */
  returnRef: Box<HTMLElement | null>;
  source: () => Anchor | null;
  /** Elementos que não contam como "clique fora" (gatilhos e camadas). */
  layers: Set<HTMLElement>;
  subs: Map<object, SubEntry>;
  focusOpt: Box<FocusOnOpen>;
  contentId: string;
  triggerId: string;
  /** Menubar: setas entre menus (dir, abrir o próximo?). */
  nav?: (dir: 1 | -1, open: boolean) => void;
}

const MenuCtx = createContext<MenuScope | null>(null);
export const MenuProvider = MenuCtx.Provider;

export function useMenuScope(): MenuScope {
  const scope = useContext(MenuCtx);
  if (!scope) throw new Error("Peça de menu usada fora do seu Root (DropdownMenu, ContextMenu ou Menubar.Menu).");
  return scope;
}

/** Estado aberto controlado ou não. */
export function useOpenState(
  open: boolean | undefined,
  defaultOpen: boolean | undefined,
  onOpenChange?: (open: boolean) => void,
) {
  const [inner, setInner] = useState(defaultOpen ?? false);
  const isOpen = open ?? inner;
  const setOpenRaw = useCallback(
    (next: boolean) => {
      if (open === undefined) setInner(next);
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );
  return [isOpen, setOpenRaw] as const;
}

export function makeSetOpen(
  raw: (next: boolean) => void,
  returnRef: Box<HTMLElement | null>,
  focusOpt: Box<FocusOnOpen>,
) {
  return (next: boolean, opts: OpenOptions = {}) => {
    if (next) focusOpt.current = opts.focus ?? "first";
    raw(next);
    if (!next && opts.restore) returnRef.current?.focus();
  };
}

/** Fecha quando o ponteiro vai para fora de todas as camadas registradas. */
export function useDismissOnOutside(open: boolean, layers: Set<HTMLElement>, onDismiss: () => void) {
  const cb = useRef(onDismiss);
  cb.current = onDismiss;
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      for (const el of layers) if (el.contains(t)) return;
      cb.current();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, layers]);
}

/** Gatilho entra no conjunto de camadas, para o clique nele não contar como "fora". */
export function useTriggerLayer(scope: MenuScope) {
  const { layers, returnRef } = scope;
  useEffect(() => {
    const el = returnRef.current;
    if (!el) return;
    layers.add(el);
    return () => {
      layers.delete(el);
    };
  }, [layers, returnRef]);
}

/** Raiz de menu com estado, foco e clique-fora. */
export function useMenuRoot(opts: {
  block: string;
  slot: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  source?: () => Anchor | null;
}): MenuScope {
  const [isOpen, setOpenRaw] = useOpenState(opts.open, opts.defaultOpen, opts.onOpenChange);
  const returnRef = useRef<HTMLElement | null>(null);
  const focusOpt = useRef<FocusOnOpen>("first");
  const [layers] = useState(() => new Set<HTMLElement>());
  const [subs] = useState(() => new Map<object, SubEntry>());
  const contentId = useId();
  const triggerId = useId();
  const setOpen = makeSetOpen(setOpenRaw, returnRef, focusOpt);
  useDismissOnOutside(isOpen, layers, () => setOpen(false));
  return {
    block: opts.block,
    slot: opts.slot,
    open: isOpen,
    setOpen,
    closeAll: (restore) => setOpen(false, { restore }),
    returnRef,
    source: opts.source ?? (() => returnRef.current?.getBoundingClientRect() ?? null),
    layers,
    subs,
    focusOpt,
    contentId,
    triggerId,
  };
}

const M = 8;
const GAP = 6;

function place(a: Anchor, w: number, h: number, mode: Mode) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let top: number;
  let left: number;
  if (mode === "side") {
    top = a.top;
    left = a.right + 4;
    if (left + w > vw - M) left = a.left - w - 4;
  } else if (mode === "point") {
    top = a.top;
    left = a.left;
    if (top + h > vh - M) top = a.top - h;
    if (left + w > vw - M) left = a.left - w;
  } else {
    top = a.bottom + GAP;
    if (top + h > vh - M && a.top - GAP - h >= M) top = a.top - GAP - h;
    if (mode === "below-end") left = a.right - w;
    else if (mode === "below-center") left = a.left + (a.right - a.left) / 2 - w / 2;
    else left = a.left;
  }
  return {
    top: Math.min(Math.max(top, M), Math.max(M, vh - h - M)),
    left: Math.min(Math.max(left, M), Math.max(M, vw - w - M)),
  };
}

/** Posiciona a camada fixa em relação à âncora; recalcula em scroll e resize. */
export function useFloating(ref: Box<HTMLElement | null>, source: () => Anchor | null, mode: Mode, enabled = true) {
  const [pos, setPos] = useState({ top: 0, left: 0 });
  useLayoutEffect(() => {
    if (!enabled) return;
    const update = () => {
      const el = ref.current;
      const a = source();
      if (!el || !a) return;
      const r = el.getBoundingClientRect();
      const p = place(a, r.width, r.height, mode);
      setPos((prev) => (prev.top === p.top && prev.left === p.left ? prev : p));
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  });
  return pos;
}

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

/** Camada flutuante do menu: portal em body, posição, setas, Esc, Tab e foco inicial. */
export function MenuLayer(props: MenuLayerProps) {
  const { scope } = props;
  if (!scope.open || typeof document === "undefined") return null;
  return createPortal(<LayerBody {...props} />, document.body);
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
    switch (e.key) {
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

export interface MenuItemProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect" | "role"> {
  /** Item desabilitado: não recebe foco nem seleção. */
  disabled?: boolean;
  /** Recua o texto para alinhar com itens que têm indicador. */
  inset?: boolean;
  /** `destructive` para ações de remoção. */
  variant?: "default" | "destructive";
  /** Disparado ao escolher o item (clique, Enter ou Espaço). Fecha o menu depois. */
  onSelect?: () => void;
}

interface ItemBaseProps extends MenuItemProps {
  partSlot: string;
  role?: "menuitem" | "menuitemcheckbox" | "menuitemradio";
  checked?: boolean;
  keepOpen?: boolean;
  indicator?: ReactNode;
}

function ItemBase({
  disabled,
  inset,
  variant = "default",
  onSelect,
  partSlot,
  role = "menuitem",
  checked,
  keepOpen,
  indicator,
  className,
  onClick,
  onKeyDown,
  onPointerMove,
  children,
  ...rest
}: ItemBaseProps) {
  const scope = useMenuScope();
  const b = scope.block;
  const select = () => {
    if (disabled) return;
    onSelect?.();
    if (!keepOpen) scope.closeAll(true);
  };
  const toggleAria = role === "menuitem" ? {} : { "aria-checked": checked === true };
  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: o papel (menuitem*) vem de `role`, sempre definido acima
    <div
      data-slot={`${scope.slot}-${partSlot}`}
      {...rest}
      role={role}
      tabIndex={-1}
      aria-disabled={disabled || undefined}
      {...toggleAria}
      data-disabled={disabled ? "" : undefined}
      className={cx(
        `${b}__item`,
        (inset || indicator !== undefined) && `${b}__item--inset`,
        variant === "destructive" && `${b}__item--destructive`,
        className,
      )}
      onClick={(e) => {
        if (disabled) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
        if (!e.defaultPrevented) select();
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        }
      }}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (!disabled && document.activeElement !== e.currentTarget) e.currentTarget.focus();
      }}
    >
      {indicator !== undefined && <span className={`${b}__indicator`}>{indicator}</span>}
      {children}
    </div>
  );
}

/** Item de ação: `role="menuitem"`. */
export function MenuItem(props: MenuItemProps) {
  return <ItemBase {...props} partSlot="item" />;
}

export interface MenuCheckboxItemProps extends MenuItemProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

/** Item de marcar/desmarcar: `role="menuitemcheckbox"`. Mantém o menu aberto. */
export function MenuCheckboxItem({ checked = false, onCheckedChange, onSelect, ...rest }: MenuCheckboxItemProps) {
  return (
    <ItemBase
      {...rest}
      partSlot="checkbox-item"
      role="menuitemcheckbox"
      checked={checked}
      keepOpen
      indicator={<CheckMark on={checked} />}
      onSelect={() => {
        onCheckedChange?.(!checked);
        onSelect?.();
      }}
    />
  );
}

interface RadioCtxValue {
  value?: string;
  onValueChange?: (value: string) => void;
}
const RadioCtx = createContext<RadioCtxValue>({});

export interface MenuRadioGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Valor marcado. */
  value?: string;
  onValueChange?: (value: string) => void;
}

/** Grupo de itens de rádio: só um marcado por vez. */
export function MenuRadioGroup({ value, onValueChange, className, ...rest }: MenuRadioGroupProps) {
  const scope = useMenuScope();
  return (
    <RadioCtx.Provider value={{ value, onValueChange }}>
      <div
        role="group"
        data-slot={`${scope.slot}-radio-group`}
        {...rest}
        className={cx(`${scope.block}__group`, className)}
      />
    </RadioCtx.Provider>
  );
}

export interface MenuRadioItemProps extends MenuItemProps {
  value: string;
}

/** Item de rádio: `role="menuitemradio"`. Mantém o menu aberto. */
export function MenuRadioItem({ value, onSelect, ...rest }: MenuRadioItemProps) {
  const group = useContext(RadioCtx);
  const on = group.value === value;
  return (
    <ItemBase
      {...rest}
      partSlot="radio-item"
      role="menuitemradio"
      checked={on}
      keepOpen
      indicator={<DotMark on={on} />}
      onSelect={() => {
        group.onValueChange?.(value);
        onSelect?.();
      }}
    />
  );
}

export function MenuLabel({ inset, className, ...rest }: HTMLAttributes<HTMLDivElement> & { inset?: boolean }) {
  const scope = useMenuScope();
  return (
    <div
      role="presentation"
      data-slot={`${scope.slot}-label`}
      {...rest}
      className={cx(`${scope.block}__label`, inset && `${scope.block}__label--inset`, className)}
    />
  );
}

export function MenuSeparator({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const scope = useMenuScope();
  return (
    <div
      role="separator"
      data-slot={`${scope.slot}-separator`}
      {...rest}
      className={cx(`${scope.block}__separator`, className)}
    />
  );
}

export function MenuShortcut({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  const scope = useMenuScope();
  return <span data-slot={`${scope.slot}-shortcut`} {...rest} className={cx(`${scope.block}__shortcut`, className)} />;
}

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
        if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {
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

/** Registra o gatilho do menu no conjunto de camadas e devolve a ref de foco. */
export function useTriggerRef(scope: MenuScope) {
  useTriggerLayer(scope);
  return (el: HTMLElement | null) => {
    scope.returnRef.current = el;
  };
}

export function CheckMark({ on }: { on: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      aria-hidden="true"
      focusable="false"
      style={{ opacity: on ? 1 : 0 }}
    >
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DotMark({ on }: { on: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      aria-hidden="true"
      focusable="false"
      style={{ opacity: on ? 1 : 0 }}
    >
      <circle cx="12" cy="12" r="4.5" fill="currentColor" />
    </svg>
  );
}
