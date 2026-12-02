import { type ButtonHTMLAttributes, useState } from "react";
import { cx } from "../../utils/cx";
import "./Toggle.css";

export interface ToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  /** Controlado: estado ligado (`true`) ou desligado. Sem ele, o estado fica interno. */
  pressed?: boolean;
  /** Estado inicial no modo não controlado. */
  defaultPressed?: boolean;
  /** Avisa cada troca de estado, controlado ou não. */
  onPressedChange?: (pressed: boolean) => void;
  /** `outline` põe borda permanente. */
  variant?: "default" | "outline";
  size?: "sm" | "md" | "lg";
}

/** Botão de duas posições (ligado/desligado) com `aria-pressed`. Para um conjunto, use `ToggleGroup`. */
export function Toggle({
  pressed,
  defaultPressed = false,
  onPressedChange,
  variant = "default",
  size = "md",
  className,
  onClick,
  ...rest
}: ToggleProps) {
  const [inner, setInner] = useState(defaultPressed);
  const on = pressed ?? inner;
  return (
    <button
      type="button"
      data-slot="toggle"
      className={cx("sn-toggle", `sn-toggle--${variant}`, `sn-toggle--${size}`, className)}
      {...rest}
      aria-pressed={on}
      data-state={on ? "on" : "off"}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (pressed === undefined) setInner(!on);
        onPressedChange?.(!on);
      }}
    />
  );
}
