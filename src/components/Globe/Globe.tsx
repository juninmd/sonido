import { type HTMLAttributes, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { useCanvasLoop } from "../../utils/useCanvasLoop";
import { useMotionPref } from "../../utils/useMotionPref";
import { useSonido } from "../SonidoProvider";
import "./Globe.css";

export interface GlobeMarker {
  label: string;
  /** Latitude em graus. */
  lat: number;
  /** Longitude em graus. */
  lng: number;
}

export interface GlobeProps extends HTMLAttributes<HTMLElement> {
  /** Nome acessível do globo. */
  label: string;
  /** Pontos marcados; cada um vira um botão que gira o globo até ele. */
  markers?: GlobeMarker[];
  /** Ligações entre marcadores, por índice, desenhadas em arco. */
  arcs?: [number, number][];
  /** Gira sozinho até a pessoa interagir. */
  autoRotate?: boolean;
}

type Vec = [number, number, number];
const RAD = Math.PI / 180;

const toVec = (lat: number, lng: number): Vec => [
  Math.cos(lat * RAD) * Math.sin(lng * RAD),
  Math.sin(lat * RAD),
  Math.cos(lat * RAD) * Math.cos(lng * RAD),
];

/** Pontos espalhados por igual na esfera (espiral de Fibonacci). */
const DOTS: Vec[] = Array.from({ length: 900 }, (_, i) => {
  const y = 1 - (i / 899) * 2;
  const r = Math.sqrt(1 - y * y);
  const a = i * Math.PI * (3 - Math.sqrt(5));
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});

/** Gira em torno do eixo Y (longitude) e depois do X (latitude): o ponto olhado vai para a frente. */
export function rotatePoint([x, y, z]: Vec, lng: number, lat: number): Vec {
  const a = -lng * RAD;
  const x1 = x * Math.cos(a) + z * Math.sin(a);
  const z1 = -x * Math.sin(a) + z * Math.cos(a);
  const b = lat * RAD;
  return [x1, y * Math.cos(b) - z1 * Math.sin(b), y * Math.sin(b) + z1 * Math.cos(b)];
}

/** Globo de pontos com marcadores e arcos. Gira arrastando, com as setas ou escolhendo um marcador. */
export function Globe({ label, markers = [], arcs = [], autoRotate = true, className, ...rest }: GlobeProps) {
  const { messages } = useSonido();
  const canvas = useRef<HTMLCanvasElement>(null);
  const view = useRef({ lng: -45, lat: 15, target: null as null | [number, number], touched: false });
  const drag = useRef<[number, number] | null>(null);
  const [active, setActive] = useState<number | null>(null);
  // Muda a cada interação para redesenhar quando não há animação (movimento reduzido).
  const [paint, setPaint] = useState(0);
  const { animate } = useMotionPref();
  const data = useRef({ markers, arcs, active, autoRotate });
  data.current = { markers, arcs, active, autoRotate };

  useCanvasLoop(
    canvas,
    () => ({
      draw: ({ ctx, w, h, still }) => {
        const el = canvas.current;
        if (!el) return;
        const v = view.current;
        const { markers, arcs, active, autoRotate } = data.current;
        if (v.target) {
          if (still) [v.lng, v.lat] = v.target;
          else {
            // Caminho mais curto pela longitude.
            const turn = ((((v.target[0] - v.lng) % 360) + 540) % 360) - 180;
            v.lng += turn * 0.08;
            v.lat += (v.target[1] - v.lat) * 0.08;
          }
        } else if (autoRotate && !v.touched && !still) v.lng += 0.15;

        const css = getComputedStyle(el);
        const ink = css.color;
        const accent = css.getPropertyValue("--sn-color-accent").trim() || ink;
        const R = Math.min(w, h) / 2 - 14;
        const project = (p: Vec, lift = 1): Vec => {
          const [x, y, z] = rotatePoint(p, v.lng, v.lat);
          return [w / 2 + x * R * lift, h / 2 - y * R * lift, z];
        };
        ctx.fillStyle = ink;
        for (const dot of DOTS) {
          const [x, y, z] = project(dot);
          if (z < 0) continue;
          ctx.globalAlpha = 0.15 + z * 0.55;
          ctx.fillRect(x - 1, y - 1, 2, 2);
        }
        ctx.globalAlpha = 1;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.5;
        for (const [from, to] of arcs) {
          const a = markers[from];
          const b = markers[to];
          if (!a || !b) continue;
          const p = toVec(a.lat, a.lng);
          const q = toVec(b.lat, b.lng);
          ctx.beginPath();
          let pen = false;
          for (let i = 0; i <= 40; i++) {
            const k = i / 40;
            const m: Vec = [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k];
            const len = Math.hypot(...m) || 1;
            const [x, y, z] = project([m[0] / len, m[1] / len, m[2] / len], 1 + Math.sin(Math.PI * k) * 0.18);
            if (z < -0.1) pen = false;
            else if (pen) ctx.lineTo(x, y);
            else {
              ctx.moveTo(x, y);
              pen = true;
            }
          }
          ctx.stroke();
        }
        ctx.fillStyle = accent;
        markers.forEach((m, i) => {
          const [x, y, z] = project(toVec(m.lat, m.lng));
          if (z < 0) return;
          ctx.beginPath();
          ctx.arc(x, y, i === active ? 7 : 4, 0, Math.PI * 2);
          ctx.fill();
        });
      },
    }),
    // Com animação o loop já redesenha; só o quadro parado precisa de `paint`.
    [animate ? 0 : paint],
  );

  const nudge = (dLng: number, dLat: number) => {
    const v = view.current;
    v.touched = true;
    v.target = null;
    v.lng += dLng;
    v.lat = Math.max(-60, Math.min(60, v.lat + dLat));
    setPaint((n) => n + 1);
  };
  const release = () => {
    drag.current = null;
  };

  return (
    <figure data-slot="globe" className={cx("sn-globe", className)} {...rest}>
      <div
        className="sn-globe__stage"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: as setas giram o globo
        tabIndex={0}
        role="application"
        // Quem chega pelo teclado para o giro automático.
        onFocus={() => {
          view.current.touched = true;
        }}
        aria-label={`${label}. ${messages.globeHint}`}
        onKeyDown={(e) => {
          const step: Record<string, [number, number]> = {
            ArrowLeft: [-12, 0],
            ArrowRight: [12, 0],
            ArrowUp: [0, 8],
            ArrowDown: [0, -8],
          };
          const move = step[e.key];
          if (!move) return;
          e.preventDefault();
          nudge(...move);
        }}
        onPointerDown={(e) => {
          drag.current = [e.clientX, e.clientY];
          e.currentTarget.setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const [x, y] = drag.current;
          drag.current = [e.clientX, e.clientY];
          nudge((x - e.clientX) * 0.4, (e.clientY - y) * 0.3);
        }}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <canvas ref={canvas} className="sn-globe__canvas" />
      </div>
      {markers.length > 0 && (
        <ul className="sn-globe__list">
          {markers.map((m, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: marcadores podem repetir o nome
            <li key={`${m.label}-${i}`}>
              <button
                type="button"
                className="sn-globe__marker"
                aria-pressed={active === i}
                onClick={() => {
                  setActive(i);
                  view.current.touched = true;
                  view.current.target = [m.lng, m.lat];
                  setPaint((n) => n + 1);
                }}
              >
                {m.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}
