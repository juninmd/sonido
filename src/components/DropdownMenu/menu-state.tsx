/** Estado, foco e posicionamento do núcleo de menus (não exportado pelo index). */
import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from "react";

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

/**
 * Posiciona a camada fixa em relação à âncora; recalcula em scroll e resize.
 * Assina a janela uma vez por abertura e junta rajadas de scroll em uma medição por quadro,
 * para não forçar layout a cada evento nem refazer as assinaturas a cada render.
 */
export function useFloating(ref: Box<HTMLElement | null>, source: () => Anchor | null, mode: Mode, enabled = true) {
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const latest = useRef({ source, mode });
  latest.current = { source, mode };
  const update = useCallback(() => {
    const el = ref.current;
    const a = latest.current.source();
    if (!el || !a) return;
    const r = el.getBoundingClientRect();
    const p = place(a, r.width, r.height, latest.current.mode);
    setPos((prev) => (prev.top === p.top && prev.left === p.left ? prev : p));
  }, [ref]);
  // Conteúdo ou âncora mudaram com o render: reposiciona antes da pintura.
  useLayoutEffect(() => {
    if (enabled) update();
  });
  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    const opts = { capture: true, passive: true } as const;
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("scroll", schedule, opts);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, opts);
    };
  }, [enabled, update]);
  return pos;
}

/** Registra o gatilho do menu no conjunto de camadas e devolve a ref de foco. */
export function useTriggerRef(scope: MenuScope) {
  useTriggerLayer(scope);
  return (el: HTMLElement | null) => {
    scope.returnRef.current = el;
  };
}
