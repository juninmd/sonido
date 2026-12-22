import {
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import { useSize } from "../../utils/useSize";
import { useSonido } from "../SonidoProvider";
import "./Lens.css";

export interface LensProps extends Omit<HTMLAttributes<HTMLElement>, "children" | "className"> {
  /**
   * Conteúdo inspecionado. A lupa mostra uma cópia do DOM já desenhado (inclusive barras animadas),
   * oculta para leitor de tela e sem foco. `<canvas>` aparece vazio na cópia.
   */
  children: ReactNode;
  /** Aumento inicial (1,5 a 4). */
  zoom?: number;
  /** Raio da lupa em px. */
  radius?: number;
  /** Posição inicial do centro, em px a partir do canto superior esquerdo. */
  initial?: { x: number; y: number };
  /** Rótulo da lupa. Padrão: mensagem `lensLabel`. */
  label?: string;
  className?: string;
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** Lupa arrastável com aro de vidro, para gráficos densos e mapas. Setas movem, Shift acelera, + e − mudam o zoom. */
export function Lens({ children, zoom = 2, radius = 64, initial, label, className, ...rest }: LensProps) {
  const { messages } = useSonido();
  const [hostRef, size] = useSize<HTMLDivElement>();
  const [pos, setPos] = useState(initial ?? { x: radius * 2, y: radius });
  const [z, setZ] = useState(clamp(zoom, 1.5, 4));
  const [said, setSaid] = useState("");
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  const content = useRef<HTMLDivElement>(null);
  const zoomed = useRef<HTMLSpanElement>(null);
  const frame = useRef<HTMLSpanElement>(null);

  // `inert` é aplicado por atributo: React 18 não reconhece o booleano e deixaria a cópia focável.
  useEffect(() => {
    frame.current?.setAttribute("inert", "");
  }, []);

  // Copia o DOM do conteúdo para a lente e acompanha mudanças (dados, animações por estilo inline).
  useEffect(() => {
    const src = content.current;
    const dst = zoomed.current;
    if (!src || !dst) return;
    let frame = 0;
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const copy = src.cloneNode(true) as HTMLElement;
        for (const el of [copy, ...copy.querySelectorAll("[id]")]) el.removeAttribute("id");
        dst.replaceChildren(copy);
      });
    };
    sync();
    if (typeof MutationObserver === "undefined") return () => cancelAnimationFrame(frame);
    const mo = new MutationObserver(sync);
    mo.observe(src, { subtree: true, childList: true, attributes: true, characterData: true });
    // Transições por classe não geram mutação: sincroniza de novo quando terminam.
    src.addEventListener("transitionend", sync);
    src.addEventListener("animationend", sync);
    return () => {
      mo.disconnect();
      src.removeEventListener("transitionend", sync);
      src.removeEventListener("animationend", sync);
      cancelAnimationFrame(frame);
    };
  }, []);

  const x = size.width ? clamp(pos.x, 0, size.width) : pos.x;
  const y = size.height ? clamp(pos.y, 0, size.height) : pos.y;
  const move = (nx: number, ny: number) =>
    setPos({ x: clamp(nx, 0, size.width || nx), y: clamp(ny, 0, size.height || ny) });

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const s = e.shiftKey ? 40 : 10;
    const d: Record<string, [number, number]> = {
      ArrowLeft: [-s, 0],
      ArrowRight: [s, 0],
      ArrowUp: [0, -s],
      ArrowDown: [0, s],
    };
    const k = d[e.key];
    if (k) {
      e.preventDefault();
      move(x + k[0], y + k[1]);
      return;
    }
    const dz = e.key === "+" || e.key === "=" ? 0.5 : e.key === "-" || e.key === "−" ? -0.5 : 0;
    if (dz) {
      e.preventDefault();
      const next = clamp(z + dz, 1.5, 4);
      setZ(next);
      setSaid(messages.lensZoom(next));
    }
  };

  const onDown = (e: PointerEvent<HTMLButtonElement>) => {
    drag.current = { dx: e.clientX - x, dy: e.clientY - y };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (drag.current) move(e.clientX - drag.current.dx, e.clientY - drag.current.dy);
  };
  const stop = () => {
    drag.current = null;
  };

  return (
    <div
      data-slot="lens"
      {...rest}
      ref={hostRef}
      className={cx("sn-lens", className)}
      style={
        {
          ...rest.style,
          "--sn-lens-x": `${x}px`,
          "--sn-lens-y": `${y}px`,
          "--sn-lens-r": `${radius}px`,
          "--sn-lens-z": z,
        } as CSSProperties
      }
    >
      <div ref={content} className="sn-lens__content">
        {children}
      </div>
      <span ref={frame} className="sn-lens__frame" aria-hidden="true">
        <span ref={zoomed} className="sn-lens__zoomed" style={{ width: size.width || undefined }} />
      </span>
      <button
        type="button"
        className="sn-lens__glass"
        aria-label={label ?? messages.lensLabel}
        onKeyDown={onKey}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={stop}
        onPointerCancel={stop}
      />
      <span className="sn-visually-hidden" aria-live="polite">
        {said}
      </span>
    </div>
  );
}
