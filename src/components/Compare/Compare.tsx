import { type CSSProperties, type HTMLAttributes, type ReactNode, useState } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./Compare.css";

export interface CompareProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Conteúdo do lado inicial (esquerda). */
  before: ReactNode;
  /** Conteúdo do lado final (direita). */
  after: ReactNode;
  /** Rótulo visível sobre o lado inicial. */
  beforeLabel?: string;
  /** Rótulo visível sobre o lado final. */
  afterLabel?: string;
  /** Posição do divisor de 0 a 100 (controlado). */
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Nome acessível do controle. */
  label?: string;
}

/** Antes e depois com divisor arrastável. Por baixo é um `input range`, então teclado e toque já funcionam. */
export function Compare({
  before,
  after,
  beforeLabel,
  afterLabel,
  value,
  defaultValue = 50,
  onChange,
  label,
  className,
  style,
  ...rest
}: CompareProps) {
  const { messages } = useSonido();
  const [inner, setInner] = useState(defaultValue);
  const pos = Math.min(100, Math.max(0, value ?? inner));
  return (
    <div
      data-slot="compare"
      className={cx("sn-compare", className)}
      style={{ "--sn-compare": `${pos}%`, ...style } as CSSProperties}
      {...rest}
    >
      <div className="sn-compare__side">
        {after}
        {afterLabel && <span className="sn-compare__tag sn-compare__tag--end">{afterLabel}</span>}
      </div>
      <div className="sn-compare__side sn-compare__side--before">
        {before}
        {beforeLabel && <span className="sn-compare__tag">{beforeLabel}</span>}
      </div>
      <input
        type="range"
        className="sn-compare__input"
        min={0}
        max={100}
        value={pos}
        aria-label={label ?? messages.compareSlider}
        aria-valuetext={`${Math.round(pos)}%`}
        onChange={(e) => {
          const next = Number(e.target.value);
          setInner(next);
          onChange?.(next);
        }}
      />
      <span className="sn-compare__handle" aria-hidden="true">
        <span className="sn-compare__knob">‹ ›</span>
      </span>
    </div>
  );
}
