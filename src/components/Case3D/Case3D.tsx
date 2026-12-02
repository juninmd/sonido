import { type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import "./Case3D.css";

export interface Case3DProps {
  /** Nome do objeto para leitor de tela. */
  label: string;
  /** Capa. */
  front: ReactNode;
  /** Contracapa. Sem ela, repete a cor de fundo. */
  back?: ReactNode;
  /** Lombada (lado esquerdo). */
  spine?: ReactNode;
  /** Largura, altura e profundidade da caixa em px. */
  width?: number;
  height?: number;
  depth?: number;
  /** Cor das faces sem conteúdo (lados, topo, base). */
  tint?: string;
  /** Ângulo inicial em graus (0 = capa de frente). */
  defaultAngle?: number;
  /** Ângulo controlado por fora. */
  angle?: number;
  onAngleChange?: (angle: number) => void;
  /** Arrastar e setas giram a caixa. Sem ele, ela fica parada no ângulo dado. */
  interactive?: boolean;
  className?: string;
}

const STEP = 15;
const norm = (a: number) => ((Math.round(a) % 360) + 360) % 360;

/**
 * Caixa 3D em CSS (capa de jogo, disco, livro) com capa, contracapa e lombada.
 * Com `interactive`, gira arrastando ou com as setas (é um `slider` de 0 a 359°) (games-gallery).
 */
export function Case3D({
  label,
  front,
  back,
  spine,
  width = 150,
  height = 210,
  depth = 22,
  tint,
  defaultAngle = -24,
  angle,
  onAngleChange,
  interactive = false,
  className,
}: Case3DProps) {
  const [own, setOwn] = useState(defaultAngle);
  const current = angle ?? own;
  const drag = useRef<{ x: number; from: number } | null>(null);
  const set = (a: number) => {
    if (angle === undefined) setOwn(a);
    onAngleChange?.(a);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!interactive || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, from: current };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current) set(drag.current.from + (e.clientX - drag.current.x) * 0.6);
  };
  const onPointerUp = () => {
    drag.current = null;
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const delta = { ArrowRight: STEP, ArrowUp: STEP, ArrowLeft: -STEP, ArrowDown: -STEP }[e.key];
    if (delta !== undefined) {
      e.preventDefault();
      set(current + delta);
    } else if (e.key === "Home") {
      e.preventDefault();
      set(0);
    } else if (e.key === "End") {
      e.preventDefault();
      set(180);
    }
  };

  const vars = {
    "--sn-case-w": `${width}px`,
    "--sn-case-h": `${height}px`,
    "--sn-case-d": `${depth}px`,
    "--sn-case-angle": `${current}deg`,
    ...(tint ? { "--sn-case-tint": tint } : {}),
  } as CSSProperties;

  const a11y = interactive
    ? {
        role: "slider",
        tabIndex: 0,
        "aria-label": label,
        "aria-valuemin": 0,
        "aria-valuemax": 359,
        "aria-valuenow": norm(current),
        "aria-valuetext": `${norm(current)}°`,
        onKeyDown,
        onPointerDown,
        onPointerMove,
        onPointerUp,
        onPointerCancel: onPointerUp,
      }
    : { role: "img", "aria-label": label };

  return (
    <div
      data-slot="case-3d"
      className={cx("sn-case", interactive && "sn-case--interactive", className)}
      style={vars}
      {...a11y}
    >
      <div className={cx("sn-case__body", drag.current && "sn-case__body--drag")} aria-hidden>
        <div className="sn-case__face sn-case__face--front">{front}</div>
        <div className="sn-case__face sn-case__face--back">{back}</div>
        <div className="sn-case__face sn-case__face--left">{spine}</div>
        <div className="sn-case__face sn-case__face--right" />
        <div className="sn-case__face sn-case__face--top" />
        <div className="sn-case__face sn-case__face--bottom" />
      </div>
    </div>
  );
}
