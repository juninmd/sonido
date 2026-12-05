import {
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useId,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import { type Tone, toneVar } from "../../utils/tone";
import { useReducedMotion } from "../../utils/useReducedMotion";
import { useSonido } from "../SonidoProvider";
import "./CardStack.css";

export type CardDecision = "save" | "skip";

export interface CardStackProps<T> extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  items: T[];
  /** Conteúdo do cartão. */
  renderItem: (item: T) => ReactNode;
  /** Nome do item para leitor de tela e anúncios. */
  getLabel: (item: T) => string;
  getKey?: (item: T, index: number) => string;
  /** Tinta do cartão. */
  getTone?: (item: T) => Tone | undefined;
  onDecide?: (item: T, decision: CardDecision) => void;
  /** Rótulo do grupo. */
  label: string;
  /** Mostrado quando a pilha acaba. Padrão: mensagem `cardsDone`. */
  empty?: ReactNode;
  saveLabel?: string;
  skipLabel?: string;
  className?: string;
}

const THRESHOLD = 100;

/**
 * Pilha de cartões: arraste para a direita para salvar, para a esquerda para pular.
 * Botões e setas fazem o mesmo, o resultado é anunciado e dá para desfazer.
 */
export function CardStack<T>({
  items,
  renderItem,
  getLabel,
  getKey = (_, i) => String(i),
  getTone,
  onDecide,
  label,
  empty,
  saveLabel,
  skipLabel,
  className,
  ...rest
}: CardStackProps<T>) {
  const { messages } = useSonido();
  const reduced = useReducedMotion();
  const [pos, setPos] = useState(0);
  const [history, setHistory] = useState<CardDecision[]>([]);
  const [dx, setDx] = useState(0);
  const [leaving, setLeaving] = useState<CardDecision | null>(null);
  const [said, setSaid] = useState("");
  const drag = useRef<{ x: number } | null>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const undoRef = useRef<HTMLButtonElement>(null);
  const hintId = useId();

  const stack = items.slice(pos, pos + 3);
  const top = items[pos];

  const decide = (d: CardDecision) => {
    if (top === undefined || leaving) return;
    const hadFocus = document.activeElement === topRef.current;
    setLeaving(d);
    setSaid((d === "save" ? messages.cardSaved : messages.cardSkipped)(getLabel(top)));
    onDecide?.(top, d);
    setTimeout(
      () => {
        setPos((p) => p + 1);
        setHistory((h) => [...h, d]);
        setLeaving(null);
        setDx(0);
        if (hadFocus) requestAnimationFrame(() => (topRef.current ?? undoRef.current)?.focus());
      },
      reduced ? 0 : 220,
    );
  };

  const undo = () => {
    // Durante a saída do cartão (`leaving`) o timeout ainda vai avançar a pilha: desfazer agora corrompe pos e histórico.
    if (!history.length || leaving) return;
    const back = items[pos - 1];
    setHistory((h) => h.slice(0, -1));
    setPos((p) => p - 1);
    if (back !== undefined) setSaid(messages.cardRestored(getLabel(back)));
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      decide("save");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      decide("skip");
    }
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current) setDx(e.clientX - drag.current.x);
  };
  const onUp = () => {
    if (!drag.current) return;
    drag.current = null;
    if (Math.abs(dx) > THRESHOLD) decide(dx > 0 ? "save" : "skip");
    else setDx(0);
  };

  const save = saveLabel ?? messages.cardSave;
  const skip = skipLabel ?? messages.cardSkip;

  return (
    <div data-slot="card-stack" {...rest} className={cx("sn-cardstack", className)}>
      <div className="sn-cardstack__deck" role="group" aria-label={label} aria-describedby={hintId}>
        {stack.length === 0 && <div className="sn-cardstack__empty">{empty ?? messages.cardsDone}</div>}
        {stack
          .map((item, depth) => {
            const isTop = depth === 0;
            const tone = getTone?.(item);
            const shift = isTop ? (leaving ? (leaving === "save" ? 480 : -480) : dx) : 0;
            const style = {
              "--sn-cardstack-depth": depth,
              "--sn-cardstack-dx": `${shift}px`,
              "--sn-cardstack-yes": isTop ? Math.max(0, Math.min(1, dx / THRESHOLD)) : 0,
              "--sn-cardstack-no": isTop ? Math.max(0, Math.min(1, -dx / THRESHOLD)) : 0,
              ...(tone ? { "--sn-cardstack-tone": toneVar(tone) } : {}),
            } as CSSProperties;
            return isTop ? (
              <div
                key={getKey(item, pos + depth)}
                ref={topRef}
                // biome-ignore lint/a11y/noNoninteractiveTabindex: o cartão do topo recebe as setas.
                tabIndex={0}
                role="article"
                aria-label={getLabel(item)}
                className={cx(
                  "sn-cardstack__card",
                  "sn-cardstack__card--top",
                  (dx !== 0 || drag.current) && !leaving && "sn-cardstack__card--dragging",
                  leaving && "sn-cardstack__card--out",
                )}
                style={style}
                onKeyDown={onKey}
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
              >
                <span className="sn-cardstack__stamp sn-cardstack__stamp--yes" aria-hidden="true">
                  {save}
                </span>
                <span className="sn-cardstack__stamp sn-cardstack__stamp--no" aria-hidden="true">
                  {skip}
                </span>
                {renderItem(item)}
              </div>
            ) : (
              <div
                key={getKey(item, pos + depth)}
                className="sn-cardstack__card"
                style={style}
                aria-hidden="true"
                inert
              >
                {renderItem(item)}
              </div>
            );
          })
          .reverse()}
      </div>
      <p id={hintId} className="sn-visually-hidden">
        {messages.cardsHint}
      </p>
      <div className="sn-cardstack__controls">
        <button type="button" className="sn-cardstack__btn" onClick={() => decide("skip")} disabled={!top}>
          {skip}
        </button>
        <button
          type="button"
          className="sn-cardstack__btn sn-cardstack__btn--save"
          onClick={() => decide("save")}
          disabled={!top}
        >
          {save}
        </button>
        <button
          ref={undoRef}
          type="button"
          className="sn-cardstack__btn sn-cardstack__btn--ghost"
          onClick={undo}
          disabled={!history.length || leaving !== null}
        >
          {messages.undo}
        </button>
      </div>
      <p className="sn-visually-hidden" aria-live="polite">
        {said}
      </p>
    </div>
  );
}
