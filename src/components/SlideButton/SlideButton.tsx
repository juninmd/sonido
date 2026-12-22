import { type HTMLAttributes, useRef, useState } from "react";
import { cx } from "../../utils/cx";
import { isRtl } from "../../utils/direction";
import "./SlideButton.css";

export interface SlideButtonProps extends HTMLAttributes<HTMLDivElement> {
  /** O que acontece ao chegar ao fim, ex.: "Deslize para pagar". */
  label: string;
  onConfirm: () => void;
  disabled?: boolean;
}

const END = 95;
/** Distância do início do trilho em que o toque ainda pega o polegar (44px e uma folga). */
const GRAB_PX = 60;

/**
 * Confirma deslizando até o fim. É um `input type="range"`: no teclado, a tecla End leva ao fim,
 * e o leitor de tela anuncia um controle deslizante.
 */
export function SlideButton({ label, onConfirm, disabled, className, ...rest }: SlideButtonProps) {
  const [value, setValue] = useState(0);
  // Clicar no fim do trilho faria o input pular para 100 e confirmar sem deslizar.
  const jumped = useRef(false);
  const cancel = () => {
    jumped.current = false;
    setValue(0);
  };
  const release = () => {
    if (value >= END) onConfirm();
    cancel();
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
        onPointerDown={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          const from = isRtl(e.currentTarget) ? box.right - e.clientX : e.clientX - box.left;
          jumped.current = from > GRAB_PX;
        }}
        onPointerCancel={cancel}
        onChange={(e) => {
          if (!jumped.current) setValue(Number(e.target.value));
        }}
        onPointerUp={release}
        onKeyUp={(e) => {
          if (e.key === "End" || e.key === "Enter") release();
        }}
        onBlur={cancel}
      />
    </div>
  );
}
