import { type CSSProperties, type HTMLAttributes, useEffect, useId, useState } from "react";
import { cx } from "../../utils/cx";
import "./LiquidGlass.css";

export interface LiquidGlassProps extends HTMLAttributes<HTMLDivElement> {
  /** Raio dos cantos em px. */
  radius?: number;
  /** Largura da borda que curva o que está atrás, em px. */
  bevel?: number;
  /** Quanto a borda desloca o fundo, em px. `0` deixa só o vidro fosco. */
  refraction?: number;
}

/** A borda nunca passa de um quinto da peça: o miolo precisa ficar sem distorção. */
const rim = (bevel: number, width: number, height: number) => Math.min(bevel, Math.round(Math.min(width, height) / 5));

/** Mapa de deslocamento: vermelho empurra em x, verde em y; o miolo neutro não distorce. */
function displacementMap(width: number, height: number, radius: number, bevel: number) {
  const svg =
    `<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">` +
    `<defs><linearGradient id="x"><stop stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient>` +
    `<linearGradient id="y" x2="0" y2="1"><stop stop-color="#000"/><stop offset="1" stop-color="#0f0"/></linearGradient></defs>` +
    `<rect width="100%" height="100%" fill="url(#x)"/>` +
    `<rect width="100%" height="100%" fill="url(#y)" style="mix-blend-mode:screen"/>` +
    `<rect x="${bevel}" y="${bevel}" width="${Math.max(0, width - bevel * 2)}" height="${Math.max(0, height - bevel * 2)}" ` +
    `rx="${Math.max(0, radius - bevel)}" fill="#808000" style="filter:blur(${bevel / 4}px)"/></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * Vidro que curva o fundo nas bordas, como uma lente. A refração só existe no Chromium; nos outros
 * navegadores fica o vidro fosco, e com transparência reduzida fica opaco. Use em peças pequenas
 * (barras, pílulas, controles): o filtro custa caro em áreas grandes.
 */
export function LiquidGlass({
  radius = 24,
  bevel = 16,
  refraction = 24,
  className,
  style,
  children,
  ...rest
}: LiquidGlassProps) {
  const [node, setNode] = useState<HTMLDivElement | null>(null);
  // A caixa inteira, com preenchimento e borda: o mapa precisa cobrir tudo o que o filtro cobre.
  const [{ width, height }, setBox] = useState({ width: 0, height: 0 });
  const [chromium, setChromium] = useState(false);
  const filter = `sn-liquid-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  useEffect(() => setChromium("userAgentData" in navigator), []);
  useEffect(() => {
    if (!node || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => setBox({ width: node.offsetWidth, height: node.offsetHeight }));
    observer.observe(node, { box: "border-box" });
    return () => observer.disconnect();
  }, [node]);
  const refracts = chromium && refraction > 0 && width > 0 && height > 0;
  return (
    <div
      ref={setNode}
      data-slot="liquid-glass"
      data-refracts={refracts || undefined}
      className={cx("sn-liquid", className)}
      style={
        {
          borderRadius: radius,
          ...(refracts && { "--sn-liquid-filter": `url(#${filter}) blur(3px) saturate(160%)` }),
          ...style,
        } as CSSProperties
      }
      {...rest}
    >
      {refracts && (
        <svg className="sn-liquid__defs" aria-hidden="true" width="0" height="0">
          <filter id={filter} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feImage
              href={displacementMap(width, height, radius, rim(bevel, width, height))}
              width={width}
              height={height}
              result="map"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={-refraction}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
      )}
      {children}
    </div>
  );
}
