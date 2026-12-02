import {
  Children,
  createContext,
  type HTMLAttributes,
  isValidElement,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./Resizable.css";

type Direction = "horizontal" | "vertical";

export interface ResizablePanelGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** `horizontal` (padrão) põe os painéis lado a lado; `vertical` empilha. */
  direction?: Direction;
  /**
   * Chamada a cada mudança de tamanho, por arraste ou teclado, com os tamanhos em % dos painéis, na ordem.
   * Não é chamada na montagem: os tamanhos iniciais são os `defaultSize`.
   */
  onLayout?: (sizes: number[]) => void;
}

export interface ResizablePanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Tamanho inicial em % do grupo. Sem ele, os painéis sem tamanho dividem o espaço igualmente. */
  defaultSize?: number;
  /** Menor tamanho em %. Padrão `0`. */
  minSize?: number;
  /** Maior tamanho em %. Padrão `100`. */
  maxSize?: number;
}

export interface ResizableHandleProps extends HTMLAttributes<HTMLDivElement> {
  /** Mostra uma alça de pegada no meio da divisória. */
  withHandle?: boolean;
  /** Passo do teclado em %. Shift multiplica por 2. Padrão `5`. */
  step?: number;
}

interface GroupCtx {
  direction: Direction;
  sizes: number[];
  limits: Array<{ min: number; max: number }>;
  getSize: () => number;
  commit: (index: number, startA: number, startB: number, delta: number) => void;
}

const GroupContext = createContext<GroupCtx>({
  direction: "horizontal",
  sizes: [],
  limits: [],
  getSize: () => 0,
  commit: () => {},
});
const PanelIndex = createContext<number>(-1);
const HandleIndex = createContext<number>(-1);

type PanelSpec = Pick<ResizablePanelProps, "defaultSize" | "minSize" | "maxSize">;

function panelSpecs(children: ReactNode): PanelSpec[] {
  const specs: PanelSpec[] = [];
  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.type === ResizablePanel) specs.push(child.props as PanelSpec);
  });
  return specs;
}

function initialSizes(specs: PanelSpec[]): number[] {
  const fixed = specs.reduce((sum, s) => sum + (s.defaultSize ?? 0), 0);
  const free = specs.filter((s) => s.defaultSize === undefined).length;
  const share = free ? Math.max(0, 100 - fixed) / free : 0;
  return specs.map((s) => s.defaultSize ?? share);
}

/**
 * Grupo de painéis redimensionáveis. Os painéis e divisórias devem ser filhos diretos.
 * Arraste a divisória ou use as setas (Home e End vão aos limites). Respeita `minSize` e `maxSize`.
 * `onLayout` recebe os tamanhos em % a cada mudança.
 */
function ResizablePanelGroupRoot({
  direction = "horizontal",
  onLayout,
  className,
  children,
  style,
  ...rest
}: ResizablePanelGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const specs = panelSpecs(children);
  // Tamanhos ficam no grupo; a lista de painéis é lida na montagem.
  const [sizes, setSizes] = useState(() => initialSizes(specs));
  const limits = specs.map((s) => ({ min: s.minSize ?? 0, max: s.maxSize ?? 100 }));

  // Avisa só quando os tamanhos mudam de fato (o estado anterior é comparado por referência).
  const reported = useRef(sizes);
  useEffect(() => {
    if (reported.current === sizes) return;
    reported.current = sizes;
    onLayout?.(sizes);
  }, [sizes, onLayout]);

  const commit = (index: number, a: number, b: number, delta: number) => {
    const la = limits[index];
    const lb = limits[index + 1];
    if (!la || !lb) return;
    // Movendo `delta` da divisória: A = a + d, B = b - d, ambos dentro de seus limites.
    const lo = Math.max(la.min - a, b - lb.max);
    const hi = Math.min(la.max - a, b - lb.min);
    const d = Math.min(Math.max(delta, lo), hi);
    setSizes((prev) => {
      if (index + 1 >= prev.length) return prev;
      const nextA = a + d;
      const nextB = b - d;
      if (prev[index] === nextA && prev[index + 1] === nextB) return prev;
      const next = [...prev];
      next[index] = nextA;
      next[index + 1] = nextB;
      return next;
    });
  };

  const getSize = () => {
    const el = ref.current;
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    return direction === "horizontal" ? r.width : r.height;
  };

  let panelCount = 0;
  let handleCount = 0;
  const indexed = Children.map(children, (child) => {
    if (!isValidElement(child)) return child;
    if (child.type === ResizablePanel) {
      const i = panelCount++;
      return <PanelIndex.Provider value={i}>{child}</PanelIndex.Provider>;
    }
    if (child.type === ResizableHandle) {
      const i = handleCount++;
      return <HandleIndex.Provider value={i}>{child}</HandleIndex.Provider>;
    }
    return child;
  });

  return (
    <GroupContext.Provider value={{ direction, sizes, limits, getSize, commit }}>
      <div
        data-slot="resizable-panel-group"
        data-direction={direction}
        ref={ref}
        className={cx("sn-resizable", `sn-resizable--${direction}`, className)}
        style={style}
        {...rest}
      >
        {indexed}
      </div>
    </GroupContext.Provider>
  );
}

/** Painel de um `ResizablePanelGroup`. O tamanho vem do grupo. */
export function ResizablePanel({ defaultSize, minSize, maxSize, className, style, ...rest }: ResizablePanelProps) {
  const group = useContext(GroupContext);
  const index = useContext(PanelIndex);
  const size = group.sizes[index];
  return (
    <div
      data-slot="resizable-panel"
      className={cx("sn-resizable__panel", className)}
      style={size === undefined ? style : { flexGrow: size, flexShrink: size, flexBasis: 0, ...style }}
      {...rest}
    />
  );
}

/**
 * Divisória entre dois painéis. Foco com Tab; setas movem (Shift dobra o passo); Home e End vão aos limites.
 * Arrastar com o ponteiro também funciona.
 */
export function ResizableHandle({
  withHandle = false,
  step = 5,
  className,
  children,
  onKeyDown,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  ...rest
}: ResizableHandleProps) {
  const { messages } = useSonido();
  const group = useContext(GroupContext);
  const index = useContext(HandleIndex);
  const drag = useRef<{ start: number; a: number; b: number; span: number } | null>(null);
  const horizontal = group.direction === "horizontal";
  const a = group.sizes[index] ?? 0;
  const b = group.sizes[index + 1] ?? 0;
  const limit = group.limits[index] ?? { min: 0, max: 100 };
  const prevKey = horizontal ? "ArrowLeft" : "ArrowUp";
  const nextKey = horizontal ? "ArrowRight" : "ArrowDown";

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    const s = e.shiftKey ? step * 2 : step;
    let delta: number;
    if (e.key === prevKey) delta = -s;
    else if (e.key === nextKey) delta = s;
    else if (e.key === "Home") delta = -Infinity;
    else if (e.key === "End") delta = Infinity;
    else return;
    e.preventDefault();
    group.commit(index, a, b, delta);
  };

  const pos = (e: PointerEvent<HTMLDivElement>) => (horizontal ? e.clientX : e.clientY);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(e);
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    drag.current = { start: pos(e), a, b, span: group.getSize() };
  };
  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    const d = drag.current;
    if (!d || d.span <= 0) return;
    group.commit(index, d.a, d.b, ((pos(e) - d.start) / d.span) * 100);
  };
  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = null;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  return (
    <div
      data-slot="resizable-handle"
      role="separator"
      tabIndex={0}
      aria-orientation={horizontal ? "vertical" : "horizontal"}
      aria-label={messages.resizePanels}
      aria-valuenow={Math.round(a)}
      aria-valuemin={limit.min}
      aria-valuemax={limit.max}
      className={cx(
        "sn-resizable__handle",
        horizontal ? "sn-resizable__handle--x" : "sn-resizable__handle--y",
        className,
      )}
      {...rest}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => {
        onPointerUp?.(e);
        endDrag(e);
      }}
      onPointerCancel={(e) => {
        onPointerCancel?.(e);
        endDrag(e);
      }}
    >
      {withHandle && <span className="sn-resizable__grip" aria-hidden />}
      {children}
    </div>
  );
}

/** Painéis redimensionáveis: `Resizable.Panel` e `Resizable.Handle` (também `ResizablePanel` e `ResizableHandle`). */
export const Resizable = /* @__PURE__ */ Object.assign(ResizablePanelGroupRoot, {
  Panel: ResizablePanel,
  Handle: ResizableHandle,
});

export { ResizablePanelGroupRoot as ResizablePanelGroup };
