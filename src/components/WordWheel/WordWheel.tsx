import {
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import { toneVar } from "../../utils/tone";
import { useReducedMotion } from "../../utils/useReducedMotion";
import { useSonido } from "../SonidoProvider";
import {
  clockwiseOrder,
  distanceFromTop,
  layoutWheel,
  nearestToTop,
  RING_RADIUS,
  rotationFor,
  TAU,
  type WheelItem,
  type WheelWord,
  wrap,
} from "./wheelModel";
import "./WordWheel.css";

export type { WheelItem, WheelWord };

export interface WordWheelProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  items: WheelItem[];
  /** Chamado quando a palavra sob o ponteiro muda. */
  onFocusChange?: (word: WheelWord, index: number) => void;
  /** Enter, Espaço ou clique na palavra que já está sob o ponteiro. */
  onActivate?: (word: WheelWord) => void;
  /** Máximo de palavras na roda. */
  max?: number;
  /** Rótulo acessível. */
  label?: string;
  /** Texto do centro quando `items` está vazio. */
  emptyLabel?: string;
  /** Texto pequeno do centro: recebe a posição (1..n) e o total. */
  formatPosition?: (position: number, total: number) => string;
  className?: string;
}

const FRICTION = 0.94;
const SNAP = 0.14;
const DRAG_SLOP = 0.04;

const titleCase = (s: string) => s.replace(/(^|\s)(\p{L})/gu, (_, sp: string, ch: string) => sp + ch.toUpperCase());

/**
 * Roda de palavras: itens em três anéis que giram com inércia. Arraste para girar, setas para passar de
 * palavra, clique para trazer uma ao ponteiro e clique de novo (ou Enter) para ativá-la.
 */
export function WordWheel({
  items,
  onFocusChange,
  onActivate,
  max = 24,
  label,
  emptyLabel,
  formatPosition,
  className,
  onKeyDown: onKeyDownProp,
  onPointerDown: onPointerDownProp,
  onPointerMove: onPointerMoveProp,
  onPointerUp: onPointerUpProp,
  onPointerCancel: onPointerCancelProp,
  ...rest
}: WordWheelProps) {
  const { messages } = useSonido();
  const wheelLabel = label ?? messages.wordWheelLabel;
  const empty = emptyLabel ?? messages.wordWheelEmpty;
  const position = formatPosition ?? messages.wordWheelPosition;
  // Chave de conteúdo: um array novo com os mesmos itens não reinicia a roda nem repete onFocusChange.
  const itemsKey = JSON.stringify(items.map(({ id, label, score, tone }) => [id, label, score, tone ?? null]));
  // biome-ignore lint/correctness/useExhaustiveDependencies: a memo é por conteúdo (itemsKey), não pela identidade de items; itemsKey descreve exatamente o conteúdo de items.
  const words = useMemo(() => layoutWheel(items, max), [itemsKey, max]);
  const order = useMemo(() => clockwiseOrder(words), [words]);
  const reduced = useReducedMotion();
  const uid = useId();
  const [focus, setFocus] = useState(0);

  const boxRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const rot = useRef(0);
  const vel = useRef(0);
  const target = useRef<number | null>(null);
  const drag = useRef<{ last: number; moved: number } | null>(null);
  const frame = useRef(0);
  const focusRef = useRef(0);
  const live = useRef({ onFocusChange, words, reduced });
  live.current = { onFocusChange, words, reduced };

  const paint = useCallback(() => {
    const list = live.current.words;
    if (layerRef.current) layerRef.current.style.transform = `rotate(${rot.current}rad)`;
    const near = nearestToTop(list, rot.current);
    for (let i = 0; i < list.length; i++) {
      const el = wordRefs.current[i];
      if (!el) continue;
      el.style.opacity = String(Math.max(0.4, 1 - distanceFromTop((list[i] as WheelWord).angle, rot.current) * 0.35));
      el.dataset.focus = String(i === near);
    }
    if (near >= 0 && near !== focusRef.current) {
      focusRef.current = near;
      setFocus(near);
      live.current.onFocusChange?.(list[near] as WheelWord, near);
    }
  }, []);

  const snapTarget = useCallback(() => {
    const list = live.current.words;
    const i = nearestToTop(list, rot.current);
    return i < 0 ? 0 : rotationFor((list[i] as WheelWord).angle, rot.current);
  }, []);

  const step = useCallback(() => {
    frame.current = 0;
    if (drag.current || live.current.words.length === 0) {
      paint();
      return;
    }
    if (Math.abs(vel.current) > 0.0008) {
      rot.current += vel.current;
      vel.current *= FRICTION;
    } else {
      vel.current = 0;
      if (target.current === null) target.current = snapTarget();
      const delta = target.current - rot.current;
      if (Math.abs(delta) < 0.0006) {
        rot.current = target.current;
        target.current = null;
        paint();
        return; // assentou: para o loop
      }
      rot.current += delta * SNAP;
    }
    paint();
    frame.current = requestAnimationFrame(step);
  }, [paint, snapTarget]);

  const kick = useCallback(() => {
    if (live.current.reduced) {
      vel.current = 0;
      rot.current = target.current ?? snapTarget();
      target.current = null;
      paint();
      return;
    }
    if (!frame.current) frame.current = requestAnimationFrame(step);
  }, [paint, step, snapTarget]);

  const spinTo = useCallback(
    (i: number) => {
      const w = live.current.words[i];
      if (!w) return;
      vel.current = 0;
      target.current = rotationFor(w.angle, rot.current);
      kick();
    },
    [kick],
  );

  // Dados novos: entra girando de trás e assenta no primeiro item.
  useEffect(() => {
    focusRef.current = -1;
    target.current = 0;
    rot.current = words.length && !live.current.reduced ? -TAU * 0.35 : 0;
    vel.current = 0;
    paint();
    kick();
  }, [words, paint, kick]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const angleOf = (e: PointerEvent) => {
    const r = boxRef.current?.getBoundingClientRect();
    if (!r) return 0;
    return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    drag.current = { last: angleOf(e), moved: 0 };
    vel.current = 0;
    target.current = null;
  };
  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const a = angleOf(e);
    const delta = wrap(a - d.last);
    d.last = a;
    d.moved += Math.abs(delta);
    if (d.moved > DRAG_SLOP && !boxRef.current?.hasPointerCapture(e.pointerId)) {
      boxRef.current?.setPointerCapture(e.pointerId);
    }
    rot.current += delta;
    vel.current = delta;
    paint();
  };
  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (d && d.moved <= DRAG_SLOP) vel.current = 0;
    kick();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const n = order.length;
    if (!n) return;
    const pos = order.indexOf(focusRef.current);
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      spinTo(order[(pos + 1) % n] as number);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      spinTo(order[(pos - 1 + n) % n] as number);
    } else if (e.key === "Home") {
      e.preventDefault();
      spinTo(0);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const w = words[focusRef.current];
      if (w) onActivate?.(w);
    }
  };

  const current = words[focus];

  return (
    <div
      data-slot="word-wheel"
      {...rest}
      ref={boxRef}
      className={cx("sn-wheel", className)}
      role="listbox"
      aria-label={wheelLabel}
      aria-activedescendant={current ? `${uid}-${focus}` : undefined}
      tabIndex={0}
      onKeyDown={(e) => {
        onKeyDownProp?.(e);
        onKeyDown(e);
      }}
      onPointerDown={(e) => {
        onPointerDownProp?.(e);
        onPointerDown(e);
      }}
      onPointerMove={(e) => {
        onPointerMoveProp?.(e);
        onPointerMove(e);
      }}
      onPointerUp={(e) => {
        onPointerUpProp?.(e);
        onPointerUp();
      }}
      onPointerCancel={(e) => {
        onPointerCancelProp?.(e);
        onPointerUp();
      }}
    >
      <div className="sn-wheel__ticks" aria-hidden />
      <div ref={layerRef} className="sn-wheel__layer">
        {words.map((w, i) => (
          <button
            key={w.item.id}
            id={`${uid}-${i}`}
            ref={(el) => {
              wordRefs.current[i] = el;
            }}
            type="button"
            role="option"
            tabIndex={-1}
            aria-selected={i === focus}
            className="sn-wheel__word"
            style={
              {
                "--a": `${w.angle}rad`,
                "--r": `${RING_RADIUS[w.ring]}cqw`,
                "--rel": w.rel,
                "--wheel-tone": w.item.tone ? toneVar(w.item.tone) : undefined,
              } as CSSProperties
            }
            onClick={() => {
              if (i === focusRef.current) onActivate?.(w);
              else spinTo(i);
            }}
          >
            <span>{w.item.label}</span>
          </button>
        ))}
      </div>
      <span className="sn-wheel__pointer" aria-hidden />
      <div className="sn-wheel__hub" aria-hidden>
        {current ? (
          <>
            <small>{position(focus + 1, words.length)}</small>
            <b key={current.item.id}>{titleCase(current.item.label)}</b>
          </>
        ) : (
          <small>{empty}</small>
        )}
      </div>
    </div>
  );
}
