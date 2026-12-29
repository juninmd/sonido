import {
  createContext,
  type HTMLAttributes,
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { cx } from "../../utils/cx";
import { Slot } from "../../utils/Slot";
import { useSonido } from "../SonidoProvider";
// Os botões de rodapé usam as classes do Button sem importar o componente.
import "../Button/Button.css";
import "./Drawer.css";

interface DrawerCtx {
  open: boolean;
  setOpen: (v: boolean) => void;
  snapPoints: number[];
  snap: number;
  setSnap: (i: number) => void;
  titleId: string;
  descId: string;
  responsive: boolean;
  portal: boolean;
}
const Ctx = createContext<DrawerCtx | null>(null);
const useDrawer = (p: string) => {
  const c = useContext(Ctx);
  if (!c) throw new Error(`${p} precisa estar dentro de <Drawer>`);
  return c;
};

export interface DrawerProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /**
   * Alturas de parada, em fração da tela (0 a 1), da menor para a maior. Arrastar para cima passa para a
   * próxima; para baixo, volta ou fecha. Padrão: `[0.5, 0.92]`.
   */
  snapPoints?: number[];
  /** Índice da parada ao abrir. */
  defaultSnap?: number;
  /** Acima de 640px vira um diálogo centralizado (sem arrastar). */
  responsive?: boolean;
  /** Monta em `document.body`. */
  portal?: boolean;
  onSnapChange?: (index: number) => void;
  children?: React.ReactNode;
}

/**
 * Gaveta que sobe da base da tela, com alça e pontos de parada. Arraste para cima para abrir mais e para
 * baixo para fechar (gesto rápido também vale). Partes: `Drawer.Trigger`, `Drawer.Content`, `Drawer.Handle`,
 * `Drawer.Header`, `Drawer.Title`, `Drawer.Description`, `Drawer.Footer` e `Drawer.Close`.
 */
function DrawerRoot({
  open,
  defaultOpen = false,
  onOpenChange,
  snapPoints = [0.5, 0.92],
  defaultSnap = 0,
  responsive = false,
  portal = false,
  onSnapChange,
  children,
}: DrawerProps) {
  const [inner, setInner] = useState(defaultOpen);
  const [snap, setSnapState] = useState(defaultSnap);
  const isOpen = open ?? inner;
  const titleId = useId();
  const descId = useId();
  const setOpen = useCallback(
    (v: boolean) => {
      if (open === undefined) setInner(v);
      if (v) setSnapState(defaultSnap);
      onOpenChange?.(v);
    },
    [open, onOpenChange, defaultSnap],
  );
  const setSnap = useCallback(
    (i: number) => {
      setSnapState(i);
      onSnapChange?.(i);
    },
    [onSnapChange],
  );
  // Com `open` controlado, a abertura não passa por setOpen: aplica a parada inicial quando isOpen vira true.
  useEffect(() => {
    if (isOpen) setSnapState(defaultSnap);
  }, [isOpen, defaultSnap]);
  return (
    <Ctx.Provider value={{ open: isOpen, setOpen, snapPoints, snap, setSnap, titleId, descId, responsive, portal }}>
      {children}
    </Ctx.Provider>
  );
}

interface AsChildProps extends HTMLAttributes<HTMLElement> {
  asChild?: boolean;
}
function DrawerTrigger({ asChild, onClick, ...rest }: AsChildProps) {
  const c = useDrawer("Drawer.Trigger");
  const props = {
    ...rest,
    "aria-haspopup": "dialog" as const,
    "aria-expanded": c.open,
    onClick: (e: MouseEvent<HTMLElement>) => {
      onClick?.(e);
      if (!e.defaultPrevented) c.setOpen(true);
    },
  };
  return asChild ? (
    <Slot data-slot="drawer-trigger" {...props} />
  ) : (
    <button
      data-slot="drawer-trigger"
      type="button"
      className="sn-button sn-button--secondary sn-button--md"
      {...props}
    />
  );
}
function DrawerClose({ asChild, onClick, ...rest }: AsChildProps) {
  const c = useDrawer("Drawer.Close");
  const props = {
    ...rest,
    onClick: (e: MouseEvent<HTMLElement>) => {
      onClick?.(e);
      if (!e.defaultPrevented) c.setOpen(false);
    },
  };
  return asChild ? (
    <Slot data-slot="drawer-close" {...props} />
  ) : (
    <button data-slot="drawer-close" type="button" className="sn-button sn-button--ghost sn-button--md" {...props} />
  );
}

const SPEED = 0.6; // px/ms: acima disso conta como gesto rápido

function DrawerContent({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  const c = useDrawer("Drawer.Content");
  const ref = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y0: number; t0: number; base: number; y: number; captured: boolean } | null>(null);
  const [dragY, setDragY] = useState<number | null>(null);
  const max = Math.max(...c.snapPoints);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (c.open && !d.open) d.showModal?.();
    if (!c.open && d.open) d.close?.();
  }, [c.open]);

  const vh = () => (typeof window === "undefined" ? 800 : window.innerHeight);
  // Deslocamento (px) do painel para a parada i: o painel tem a altura da maior parada.
  const offsetFor = (i: number) => (max - (c.snapPoints[i] ?? max)) * vh();

  const down = (e: PointerEvent<HTMLDivElement>) => {
    // A alça é um botão, mas arrastar por ela é o gesto principal: só botões de conteúdo bloqueiam.
    const control = (e.target as HTMLElement).closest("button, a, input, select, textarea, [data-no-drag]");
    if (control && !control.matches('[data-slot="drawer-handle"]')) return;
    if (c.responsive && window.matchMedia?.("(min-width: 640px)").matches) return;
    drag.current = {
      y0: e.clientY,
      t0: performance.now(),
      base: offsetFor(c.snap),
      y: offsetFor(c.snap),
      captured: false,
    };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    // Captura só quando o arraste começa: capturar no pointerdown faria o clique na alça virar clique no painel.
    if (!d.captured && Math.abs(e.clientY - d.y0) >= 4) {
      d.captured = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
    d.y = Math.max(0, d.base + e.clientY - d.y0);
    setDragY(d.y);
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    setDragY(null);
    const dist = e.clientY - d.y0;
    if (Math.abs(dist) < 4) return;
    const v = dist / Math.max(1, performance.now() - d.t0);
    if (v > SPEED) return c.snap > 0 ? c.setSnap(c.snap - 1) : c.setOpen(false);
    if (v < -SPEED) return c.setSnap(Math.min(c.snapPoints.length - 1, c.snap + 1));
    const closeAt = offsetFor(0) + (c.snapPoints[0] * vh()) / 2;
    if (d.y > closeAt) return c.setOpen(false);
    let best = 0;
    c.snapPoints.forEach((_, i) => {
      if (Math.abs(offsetFor(i) - d.y) < Math.abs(offsetFor(best) - d.y)) best = i;
    });
    c.setSnap(best);
  };

  /** O navegador assumiu o toque para rolar: não foi um gesto da gaveta, então nada muda. */
  const cancel = () => {
    drag.current = null;
    setDragY(null);
  };

  // Em dvh (e não em px de window.innerHeight) o servidor e o cliente geram o mesmo estilo na hidratação.
  const y = dragY != null ? `${dragY}px` : `${+((max - (c.snapPoints[c.snap] ?? max)) * 100).toFixed(4)}dvh`;
  // Em repouso o painel tem a altura da parada visível; durante o arraste usa a maior para deslizar sem recorte.
  const height = dragY != null ? max : (c.snapPoints[c.snap] ?? max);
  const clampedHeight = Math.min(1, Math.max(0, height));
  const dialog = (
    // biome-ignore lint/a11y/useKeyWithClickEvents: clique no fundo fecha; o Esc já é tratado pelo <dialog>
    <dialog
      data-slot="drawer"
      ref={ref}
      className={cx("sn-drawer", c.responsive && "sn-drawer--responsive", className)}
      aria-labelledby={c.titleId}
      aria-describedby={c.descId}
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        c.setOpen(false);
      }}
      onClose={() => c.setOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) c.setOpen(false);
      }}
    >
      <div
        ref={panel}
        className={cx("sn-drawer__panel", dragY != null && "sn-drawer__panel--drag")}
        style={{ height: `${clampedHeight * 100}dvh`, ["--sn-drawer-y" as string]: y }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={cancel}
        {...rest}
      >
        {children}
      </div>
    </dialog>
  );
  return c.portal && typeof document !== "undefined" ? createPortal(dialog, document.body) : dialog;
}

/** Alça de arrastar. Também alterna entre as paradas pelo teclado (Enter/Espaço) e por clique. */
function DrawerHandle({ className, ...rest }: HTMLAttributes<HTMLButtonElement>) {
  const c = useDrawer("Drawer.Handle");
  const { messages } = useSonido();
  return (
    <button
      data-slot="drawer-handle"
      type="button"
      className={cx("sn-drawer__handle", className)}
      aria-label={messages.drawerHandle}
      onClick={() => c.setSnap((c.snap + 1) % c.snapPoints.length)}
      {...rest}
    >
      <i aria-hidden />
    </button>
  );
}

const part =
  (cls: string) =>
  ({ className, ...rest }: HTMLAttributes<HTMLDivElement>) => <div className={cx(cls, className)} {...rest} />;

function DrawerTitle({ className, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  const c = useDrawer("Drawer.Title");
  return <h2 data-slot="drawer-title" id={c.titleId} className={cx("sn-drawer__title", className)} {...rest} />;
}
function DrawerDescription({ className, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  const c = useDrawer("Drawer.Description");
  return <p data-slot="drawer-description" id={c.descId} className={cx("sn-drawer__desc", className)} {...rest} />;
}

/**
 * Gaveta que sobe da base da tela, com alça e pontos de parada (`snapPoints`).
 * Partes: `Drawer.Trigger`, `Content`, `Handle`, `Header`, `Title`, `Description`, `Body`, `Footer`, `Close`.
 */
export const Drawer = /* @__PURE__ */ Object.assign(DrawerRoot, {
  Trigger: DrawerTrigger,
  Content: DrawerContent,
  Handle: DrawerHandle,
  Header: part("sn-drawer__header"),
  Title: DrawerTitle,
  Description: DrawerDescription,
  Body: part("sn-drawer__body"),
  Footer: part("sn-drawer__footer"),
  Close: DrawerClose,
});
