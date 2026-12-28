import { type CSSProperties, type HTMLAttributes, type PointerEvent, type ReactNode, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { type Tone, toneVar } from "../../utils/tone";
import { useSonido } from "../SonidoProvider";
import "./SwipeRow.css";

export interface SwipeAction {
  label: string;
  onSelect: () => void;
  /** Cor do fundo da ação. Padrão: `violet`; use `danger` para destrutivas. */
  tone?: Tone;
  icon?: ReactNode;
}

export interface SwipeRowProps extends Omit<HTMLAttributes<HTMLElement>, "children" | "className"> {
  /** Conteúdo da linha. */
  children: ReactNode;
  /** Ações reveladas ao arrastar para a esquerda (até 3). */
  actions: SwipeAction[];
  /** Nome do item, usado no botão "Mais ações para …". */
  itemLabel: string;
  className?: string;
}

const ACTION_W = 84;

/**
 * Linha que revela ações ao ser arrastada para o lado. Arrastar nunca é o único caminho:
 * o botão ⋯ abre as mesmas ações (WCAG 2.5.7), e elas ficam fora da ordem de Tab até abrir.
 */
export function SwipeRow({ children, actions, itemLabel, className, ...rest }: SwipeRowProps) {
  const { messages } = useSonido();
  const [open, setOpen] = useState(false);
  const [dx, setDx] = useState<number | null>(null);
  // `sign` é -1 em RTL: o CSS (`[dir="rtl"] .sn-swipe__row`) espelha a transformação, então o JS
  // inverte o delta uma vez só. O valor guardado em `--sn-swipe-dx` continua lógico (negativo = revelar).
  const drag = useRef<{ x: number; base: number; last: number; sign: 1 | -1 } | null>(null);
  const more = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  const width = actions.length * ACTION_W;

  const set = (o: boolean, focus?: "first" | "more") => {
    setOpen(o);
    setDx(null);
    if (focus === "first") requestAnimationFrame(() => first.current?.focus());
    if (focus === "more") more.current?.focus();
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a, input")) return;
    const rtl = e.currentTarget.closest('[dir="rtl"]') !== null;
    drag.current = { x: e.clientX, base: open ? -width : 0, last: open ? -width : 0, sign: rtl ? -1 : 1 };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    d.last = Math.max(-width - 24, Math.min(0, d.base + d.sign * (e.clientX - d.x)));
    setDx(d.last);
  };
  const onUp = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    set(d.last < -width / 2);
  };

  const offset = dx ?? (open ? -width : 0);

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: Esc fecha as ações a partir de qualquer botão delas.
    <div
      data-slot="swipe-row"
      {...rest}
      className={cx("sn-swipe", open && "sn-swipe--open", dx !== null && "sn-swipe--dragging", className)}
      style={{ ...rest.style, "--sn-swipe-dx": `${offset}px` } as CSSProperties}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) set(false, "more");
      }}
    >
      <div className="sn-swipe__actions" inert={!open} aria-hidden={!open}>
        {actions.map((a, i) => (
          <button
            key={a.label}
            ref={i === 0 ? first : undefined}
            type="button"
            className="sn-swipe__action"
            style={{ "--sn-swipe-tone": toneVar(a.tone ?? "violet") } as CSSProperties}
            onClick={() => {
              a.onSelect();
              set(false, "more");
            }}
          >
            {a.icon}
            {a.label}
          </button>
        ))}
      </div>
      <div
        className="sn-swipe__row"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <div className="sn-swipe__content">{children}</div>
        <button
          ref={more}
          type="button"
          className="sn-swipe__more"
          aria-expanded={open}
          aria-label={messages.moreActionsFor(itemLabel)}
          onClick={() => set(!open, open ? undefined : "first")}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <circle cx="5" cy="12" r="2" fill="currentColor" />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
            <circle cx="19" cy="12" r="2" fill="currentColor" />
          </svg>
        </button>
      </div>
    </div>
  );
}
