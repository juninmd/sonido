import {
  type CSSProperties,
  Fragment,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
} from "react";
import { cx } from "../../utils/cx";
import { useReducedMotion } from "../../utils/useReducedMotion";
import "./WheelPicker.css";

export interface WheelOption {
  value: string;
  label?: string;
}

export interface WheelColumn {
  /** Rótulo acessível da coluna (ex.: "Hora"). */
  label: string;
  options: Array<string | WheelOption>;
}

export interface WheelPickerProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "className"> {
  columns: WheelColumn[];
  /** Um valor por coluna. */
  value: string[];
  onChange: (value: string[]) => void;
  /** Rótulo do grupo. */
  label: string;
  /** Entre colunas (ex.: ":"). */
  separator?: ReactNode;
  /** Linhas visíveis (ímpar). */
  rows?: 3 | 5 | 7;
  className?: string;
}

const ROW = 40;
const norm = (o: string | WheelOption): WheelOption => (typeof o === "string" ? { value: o } : o);

interface ColumnProps {
  column: WheelColumn;
  value: string;
  rows: 3 | 5 | 7;
  onPick: (v: string) => void;
}

function Column({ column, value, onPick, rows }: ColumnProps) {
  const reduced = useReducedMotion();
  const id = useId();
  const ul = useRef<HTMLDivElement>(null);
  const opts = column.options.map(norm);
  const idx = Math.max(
    0,
    opts.findIndex((o) => o.value === value),
  );
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const typed = useRef({ text: "", at: 0 });
  const lock = useRef(false);
  // Duas colunas girando juntas: a que para depois usa os valores de agora, e não desfaz a outra.
  const pick = useRef(onPick);
  pick.current = onPick;

  const centerOf = (i: number) => {
    const el = ul.current;
    const li = el?.children[i] as HTMLElement | undefined;
    return el && li ? li.offsetTop + li.offsetHeight / 2 - el.clientHeight / 2 : 0;
  };
  const half = Math.floor(rows / 2);
  const nearest = (el: HTMLElement, center: number) => {
    let best = 0;
    let dist = Number.POSITIVE_INFINITY;
    Array.from(el.children).forEach((child, k) => {
      const li = child as HTMLElement;
      const d = Math.abs(li.offsetTop + li.offsetHeight / 2 - center);
      if (d < dist) {
        dist = d;
        best = k;
      }
    });
    return best;
  };
  // Fora da janela visível o option continua no DOM para o scroll-snap nativo, mas some para
  // hit-test/leitor de tela às cegas não o encontram fora do recorte da coluna.
  const paintWindow = (el: HTMLElement) => {
    const best = nearest(el, el.scrollTop + el.clientHeight / 2);
    Array.from(el.children).forEach((child, k) => {
      const li = child as HTMLElement;
      const visible = Math.abs(k - best) <= half;
      li.style.opacity = visible ? "" : "0";
      li.style.pointerEvents = visible ? "" : "none";
    });
  };

  // Mantém a roda no valor (inclusive quando ele muda por fora).
  // biome-ignore lint/correctness/useExhaustiveDependencies: centerOf lê o DOM.
  useEffect(() => {
    const el = ul.current;
    if (!el) return;
    const top = centerOf(idx);
    if (Math.abs(el.scrollTop - top) < 2) {
      paintWindow(el);
      return;
    }
    lock.current = true;
    el.scrollTo?.({ top, behavior: reduced ? "instant" : "smooth" });
    paintWindow(el);
    setTimeout(() => (lock.current = false), reduced ? 0 : 320);
  }, [idx, reduced]);

  useEffect(() => () => clearTimeout(settle.current), []);

  const onScroll = () => {
    const el = ul.current;
    if (!el) return;
    paintWindow(el);
    if (lock.current) return;
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      if (!el) return;
      const best = nearest(el, el.scrollTop + el.clientHeight / 2);
      if (opts[best] && opts[best].value !== value) pick.current(opts[best].value);
    }, 90);
  };

  const go = (i: number) => {
    const o = opts[Math.max(0, Math.min(opts.length - 1, i))];
    if (o && o.value !== value) onPick(o.value);
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step: Record<string, number> = { ArrowDown: 1, ArrowUp: -1, PageDown: 5, PageUp: -5 };
    if (e.key in step) {
      e.preventDefault();
      go(idx + (step[e.key] as number));
    } else if (e.key === "Home") {
      e.preventDefault();
      go(0);
    } else if (e.key === "End") {
      e.preventDefault();
      go(opts.length - 1);
    } else if (e.key.length === 1 && /\S/.test(e.key)) {
      const now = Date.now();
      const t = now - typed.current.at < 900 ? typed.current.text + e.key : e.key;
      typed.current = { text: t, at: now };
      const hit = opts.findIndex((o) => (o.label ?? o.value).toLowerCase().startsWith(t.toLowerCase()));
      if (hit >= 0) go(hit);
    }
  };

  return (
    <div
      ref={ul}
      role="listbox"
      tabIndex={0}
      aria-label={column.label}
      aria-activedescendant={`${id}-${idx}`}
      className="sn-wheelpicker__column"
      onScroll={onScroll}
      onKeyDown={onKey}
    >
      {opts.map((o, i) => (
        // biome-ignore lint/a11y/useKeyWithClickEvents lint/a11y/useFocusableInteractive: o foco fica no listbox (aria-activedescendant).
        <div
          key={o.value}
          id={`${id}-${i}`}
          role="option"
          aria-selected={i === idx}
          className="sn-wheelpicker__option"
          style={Math.abs(i - idx) > half ? { opacity: 0, pointerEvents: "none" } : undefined}
          onClick={() => go(i)}
        >
          {o.label ?? o.value}
        </div>
      ))}
    </div>
  );
}

/** Roda de seleção com scroll-snap nativo (horário, quantidade, data curta). Uma ou mais colunas. */
export function WheelPicker({
  columns,
  value,
  onChange,
  label,
  separator,
  rows = 5,
  className,
  ...rest
}: WheelPickerProps) {
  return (
    <div
      data-slot="wheel-picker"
      {...rest}
      role="group"
      aria-label={label}
      className={cx("sn-wheelpicker", className)}
      style={{ ...rest.style, "--sn-wheelpicker-rows": rows, "--sn-wheelpicker-row": `${ROW}px` } as CSSProperties}
    >
      {columns.map((c, i) => (
        <Fragment key={c.label}>
          {i > 0 && separator != null && (
            <span className="sn-wheelpicker__sep" aria-hidden="true">
              {separator}
            </span>
          )}
          <Column
            column={c}
            value={value[i] ?? norm(c.options[0] ?? "").value}
            rows={rows}
            onPick={(v) => {
              const next = columns.map((col, k) => value[k] ?? norm(col.options[0] ?? "").value);
              next[i] = v;
              onChange(next);
            }}
          />
        </Fragment>
      ))}
    </div>
  );
}
