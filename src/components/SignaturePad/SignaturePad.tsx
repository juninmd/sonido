import { type HTMLAttributes, useCallback, useEffect, useId, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { Button } from "../Button";
import { useSonido } from "../SonidoProvider";
import "./SignaturePad.css";

export interface SignaturePadProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Título do campo. */
  label: string;
  /** Recebe a assinatura em PNG (data URL), ou `null` quando está vazia. */
  onChange?: (png: string | null) => void;
  /** Altura da área em px. */
  height?: number;
  /** Espessura do traço em px. */
  strokeWidth?: number;
}

type Point = [x: number, y: number];

/**
 * Área para assinar com dedo, caneta ou mouse, com desfazer e limpar.
 * Quem não pode desenhar digita o nome, que vira a assinatura.
 */
export function SignaturePad({
  label,
  onChange,
  height = 180,
  strokeWidth = 2.5,
  className,
  ...rest
}: SignaturePadProps) {
  const { messages } = useSonido();
  const id = useId();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [strokes, setStrokes] = useState<Point[][]>([]);
  const [typed, setTyped] = useState("");
  const drawing = useRef<Point[] | null>(null);
  const empty = strokes.length === 0 && !typed.trim();

  const paint = useCallback(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const ratio = window.devicePixelRatio || 1;
    el.width = Math.max(1, el.clientWidth * ratio);
    el.height = Math.max(1, el.clientHeight * ratio);
    ctx.scale(ratio, ratio);
    // A tinta segue a cor do texto do tema.
    const ink = getComputedStyle(el).color;
    ctx.strokeStyle = ink;
    ctx.fillStyle = ink;
    ctx.lineWidth = strokeWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const all = drawing.current ? [...strokes, drawing.current] : strokes;
    for (const stroke of all) {
      const [first, ...others] = stroke;
      if (!first) continue;
      ctx.beginPath();
      ctx.moveTo(first[0], first[1]);
      // Um toque sem arrasto deixa um ponto.
      for (const p of others.length ? others : [first]) ctx.lineTo(p[0], p[1]);
      ctx.stroke();
    }
    if (!all.length && typed.trim()) {
      ctx.font = `italic 40px cursive`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(typed.trim(), el.clientWidth / 2, el.clientHeight / 2, el.clientWidth - 24);
    }
  }, [strokes, typed, strokeWidth]);

  const notify = useRef(onChange);
  notify.current = onChange;
  const touched = useRef(false);

  useEffect(() => {
    paint();
    if (touched.current) notify.current?.(empty ? null : (canvas.current?.toDataURL("image/png") ?? null));
  }, [paint, empty]);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const ro = new ResizeObserver(() => paint());
    ro.observe(el);
    return () => ro.disconnect();
  }, [paint]);

  const at = (e: { clientX: number; clientY: number }): Point => {
    const box = canvas.current?.getBoundingClientRect();
    return [e.clientX - (box?.left ?? 0), e.clientY - (box?.top ?? 0)];
  };
  const finish = () => {
    const stroke = drawing.current;
    if (!stroke) return;
    drawing.current = null;
    touched.current = true;
    setStrokes((s) => [...s, stroke]);
  };
  const clear = () => {
    touched.current = true;
    setStrokes([]);
    setTyped("");
  };

  return (
    <div data-slot="signature-pad" className={cx("sn-sign", className)} {...rest}>
      <span className="sn-sign__label" id={`${id}-label`}>
        {label}
      </span>
      <canvas
        ref={canvas}
        className="sn-sign__canvas"
        style={{ height }}
        role="img"
        aria-labelledby={`${id}-label ${id}-state`}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture?.(e.pointerId);
          setTyped("");
          drawing.current = [at(e)];
          paint();
        }}
        onPointerMove={(e) => {
          if (!drawing.current) return;
          drawing.current.push(at(e));
          paint();
        }}
        onPointerUp={finish}
        onPointerCancel={finish}
      />
      <span id={`${id}-state`} className="sn-visually-hidden">
        {empty ? messages.signatureEmpty : messages.signatureFilled}
      </span>
      <div className="sn-sign__row">
        <input
          type="text"
          className="sn-sign__typed"
          aria-label={messages.signatureTyped}
          placeholder={messages.signatureTyped}
          autoComplete="name"
          value={typed}
          onChange={(e) => {
            touched.current = true;
            setStrokes([]);
            setTyped(e.target.value);
          }}
        />
        <Button variant="ghost" size="sm" disabled={!strokes.length} onClick={() => setStrokes(strokes.slice(0, -1))}>
          {messages.undo}
        </Button>
        <Button variant="secondary" size="sm" disabled={empty} onClick={clear}>
          {messages.clear}
        </Button>
      </div>
    </div>
  );
}
