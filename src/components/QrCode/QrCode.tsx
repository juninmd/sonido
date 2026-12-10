import type { SVGAttributes } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import { qrEncode } from "./qrEncode";
import "./QrCode.css";

export interface QrCodeProps extends Omit<SVGAttributes<SVGSVGElement>, "className"> {
  /** Texto codificado: link ou Pix copia e cola (até 412 bytes). */
  value: string;
  /** Nome acessível: diga o que a pessoa ganha ao ler. */
  label: string;
  /** Lado em px. */
  size?: number;
  className?: string;
}

/** QR Code em SVG, sem dependência. Fica sempre escuro sobre claro, que é o que as câmeras leem. */
export function QrCode({ value, label, size = 200, className, ...rest }: QrCodeProps) {
  const { messages } = useSonido();
  let grid: boolean[][];
  try {
    grid = qrEncode(value);
  } catch {
    return (
      <svg
        data-slot="qr-code"
        {...rest}
        className={cx("sn-qr", className)}
        role="img"
        aria-label={messages.invalid(label)}
        width={size}
        height={size}
        viewBox="0 0 1 1"
      >
        <rect className="sn-qr__bg" width={1} height={1} />
      </svg>
    );
  }
  // 4 módulos de margem (zona de silêncio exigida pela norma).
  const side = grid.length + 8;
  const path = grid.map((row, r) => row.map((dark, c) => (dark ? `M${c + 4} ${r + 4}h1v1h-1z` : "")).join("")).join("");
  return (
    <svg
      data-slot="qr-code"
      {...rest}
      className={cx("sn-qr", className)}
      role="img"
      aria-label={label}
      width={size}
      height={size}
      viewBox={`0 0 ${side} ${side}`}
      shapeRendering="crispEdges"
    >
      <rect className="sn-qr__bg" width={side} height={side} />
      <path className="sn-qr__ink" d={path} />
    </svg>
  );
}
