import { type HTMLAttributes, useState } from "react";
import { cx } from "../../utils/cx";
import "./SlideButton.css";

export interface SlideButtonProps extends HTMLAttributes<HTMLDivElement> {
  /** O que acontece ao chegar ao fim, ex.: "Deslize para pagar". */
  label: string;
  onConfirm: () => void;
  disabled?: boolean;
}

const END = 95;

/**
 * Confirma deslizando até o fim. É um `input type="range"`: no teclado, a tecla End leva ao fim,
 * e o leitor de tela anuncia um controle deslizante.
 */
export function SlideButton({ label, onConfirm, disabled, className, ...rest }: SlideButtonProps) {
  const [value, setValue] = useState(0);
  const release = () => {
    if (value >= END) onConfirm();
    setValue(0);
  };
  return (
    <div data-slot="slide-button" className={cx("sn-slide", className)} {...rest}>
      <span className="sn-slide__label" aria-hidden="true">
        {label}
      </span>
      <input
        type="range"
        className="sn-slide__input"
        min={0}
        max={100}
        value={value}
        disabled={disabled}
        aria-label={label}
        onChange={(e) => setValue(Number(e.target.value))}
        onPointerUp={release}
        onKeyUp={(e) => {
          if (e.key === "End" || e.key === "Enter") release();
        }}
        onBlur={() => setValue(0)}
      />
    </div>
  );
}
