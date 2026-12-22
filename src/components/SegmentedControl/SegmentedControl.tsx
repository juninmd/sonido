import {
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import "./SegmentedControl.css";

export interface SegmentedOption<V extends string> {
  value: V;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface SegmentedControlProps<V extends string>
  extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "className"> {
  /** De 2 a 6 opções. */
  options: SegmentedOption<V>[];
  value: V;
  onChange: (value: V) => void;
  /** Rótulo acessível do grupo. */
  label: string;
  size?: "sm" | "md";
  /** Ocupa toda a largura do pai. */
  block?: boolean;
  className?: string;
}

/**
 * Escolha única entre poucas opções, com um polegar que desliza e pode ser arrastado.
 * radiogroup com foco itinerante: setas trocam, Home/End vão às pontas.
 */
export function SegmentedControl<V extends string>({
  options,
  value,
  onChange,
  label,
  size = "md",
  block,
  className,
  onKeyDown,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  ...rest
}: SegmentedControlProps<V>) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const root = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; w: number; moved: boolean } | null>(null);
  const [offset, setOffset] = useState(0);
  const current = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );
  const n = options.length;

  const pick = (i: number, focus = false) => {
    const o = options[i];
    if (!o || o.disabled) return;
    if (o.value !== value) onChange(o.value);
    if (focus) refs.current[i]?.focus();
  };

  const step = (from: number, dir: number) => {
    for (let k = 1; k <= n; k++) {
      const i = (from + dir * k + n * k) % n;
      if (!options[i]?.disabled) return i;
    }
    return from;
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const rtl = root.current ? getComputedStyle(root.current).direction === "rtl" : false;
    const map: Record<string, () => number> = {
      ArrowRight: () => step(current, rtl ? -1 : 1),
      ArrowDown: () => step(current, 1),
      ArrowLeft: () => step(current, rtl ? 1 : -1),
      ArrowUp: () => step(current, -1),
      Home: () => step(-1 + n, 1),
      End: () => step(0, -1),
    };
    const go = map[e.key];
    if (!go) return;
    e.preventDefault();
    pick(go(), true);
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const w = (r.width - 8) / n;
    const i = Math.floor((e.clientX - r.left - 4) / w);
    if (i !== current) return;
    drag.current = { x: e.clientX, w, moved: false };
    el.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    if (d.moved) setOffset(Math.max(-current * d.w, Math.min((n - 1 - current) * d.w, dx)));
  };
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    setOffset(0);
    if (!d?.moved) return;
    const target = Math.max(0, Math.min(n - 1, current + Math.round((e.clientX - d.x) / d.w)));
    pick(target);
    // O clique que vem depois do arraste não deve trocar a opção de novo.
    root.current?.addEventListener("click", (ev) => ev.stopPropagation(), { capture: true, once: true });
  };

  return (
    <div
      data-slot="segmented-control"
      {...rest}
      ref={root}
      role="radiogroup"
      aria-label={label}
      className={cx(
        "sn-segmented",
        `sn-segmented--${size}`,
        block && "sn-segmented--block",
        offset !== 0 && "sn-segmented--dragging",
        className,
      )}
      style={{ ...rest.style, "--sn-seg-n": n, "--sn-seg-i": current, "--sn-seg-drag": `${offset}px` } as CSSProperties}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        onKey(e);
      }}
      onPointerDown={(e) => {
        onPointerDown?.(e);
        onDown(e);
      }}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        onMove(e);
      }}
      onPointerUp={(e) => {
        onPointerUp?.(e);
        onUp(e);
      }}
      onPointerCancel={(e) => {
        onPointerCancel?.(e);
        drag.current = null;
        setOffset(0);
      }}
    >
      <span className="sn-segmented__thumb" aria-hidden="true" />
      {options.map((o, i) => (
        <button
          key={o.value}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="radio"
          aria-checked={i === current}
          tabIndex={i === current ? 0 : -1}
          disabled={o.disabled}
          className="sn-segmented__option"
          onClick={() => pick(i)}
        >
          {o.icon}
          <span>{o.label}</span>
        </button>
      ))}
    </div>
  );
}
