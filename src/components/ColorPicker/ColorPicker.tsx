export type { ColorPreset } from "./color-math";

import { useId, useState } from "react";
import { cx } from "../../utils/cx";
import { Popover } from "../Popover";
import { useSonido } from "../SonidoProvider";
import "../TextField/TextField.css";
import "./ColorPicker.css";
import { ColorPickerPanel } from "./ColorPickerPanel";
import { FALLBACK, formatColor, type Hsv, hsvToRgb, type PresetInput, parseColor } from "./color-math";

export interface ColorPickerProps {
  /** Cor como hexadecimal. Controlado quando presente. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Mostra o controle de opacidade no cartão. */
  alpha?: boolean;
  /** Amostras rápidas no cartão. */
  presets?: PresetInput[];
  /** Para que serve a cor; nomeia o botão e o cartão. Padrão: texto interno "Cor". */
  label?: string;
  /** Mostra o hexadecimal ao lado da amostra. Padrão `true`. */
  showValue?: boolean;
  /** Tamanho do botão. */
  size?: "sm" | "md";
  /** Envia a cor com um formulário (input escondido). */
  name?: string;
  disabled?: boolean;
  id?: string;
  className?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** Botão com amostra que abre o cartão de cor (`ColorPickerPanel`) num `Popover`. */
export function ColorPicker({
  value,
  defaultValue = "#5b8cff",
  onValueChange,
  alpha = false,
  presets,
  label: labelProp,
  showValue = true,
  size = "md",
  name,
  disabled = false,
  id,
  className,
  open,
  defaultOpen,
  onOpenChange,
}: ColorPickerProps) {
  const { messages } = useSonido();
  const autoId = useId();
  const label = labelProp ?? messages.color;
  const [inner, setInner] = useState<Hsv>(() => parseColor(defaultValue) ?? FALLBACK);
  const current = (value !== undefined ? parseColor(value) : null) ?? inner;
  const hex = formatColor({ ...current, a: alpha ? current.a : 100 }, alpha);
  const [r, g, b] = hsvToRgb(current);

  const handleChange = (next: string) => {
    const parsed = parseColor(next);
    if (parsed && value === undefined) setInner(parsed);
    onValueChange?.(next);
  };

  return (
    <span data-slot="color-picker" className={cx("sn-colorpicker", className)}>
      <Popover
        label={label}
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
        trigger={(p) => (
          <button
            {...p}
            type="button"
            id={id ?? autoId}
            disabled={disabled}
            aria-label={`${label}: ${hex.toUpperCase()}`}
            className={cx(
              "sn-field__control",
              "sn-colorpicker__trigger",
              size === "sm" && "sn-colorpicker__trigger--sm",
              !showValue && "sn-colorpicker__trigger--swatch",
            )}
          >
            <span
              className="sn-colorpicker__swatch"
              style={{ backgroundColor: `rgb(${r} ${g} ${b} / ${alpha ? current.a / 100 : 1})` }}
              aria-hidden
            />
            {showValue && <span className="sn-colorpicker__value">{hex.toUpperCase()}</span>}
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        )}
      >
        <ColorPickerPanel
          value={value}
          defaultValue={defaultValue}
          onValueChange={handleChange}
          alpha={alpha}
          presets={presets}
          label={label}
        />
      </Popover>
      {name && <input type="hidden" name={name} value={hex} disabled={disabled} />}
    </span>
  );
}
