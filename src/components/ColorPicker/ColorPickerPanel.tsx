import {
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "../TextField/TextField.css";
import "./ColorPicker.css";
import { areaKeyHandler, sliderKeyHandler } from "./color-keys";
import {
  clamp,
  FALLBACK,
  formatColor,
  type Hsv,
  hsvToRgb,
  normalizePresets,
  type PresetInput,
  parseColor,
} from "./color-math";

export interface ColorPickerPanelProps {
  /** Cor como hexadecimal (`#rrggbb`, com alfa `#rrggbbaa` quando `alpha` está ligado). Aceita `#rgb` e `rgb()` vindos de fora. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Mostra o controle de opacidade. Sem ele, a opacidade do valor é descartada. */
  alpha?: boolean;
  /** Amostras rápidas abaixo dos controles. */
  presets?: PresetInput[];
  /** Nome acessível do painel. */
  label?: string;
  className?: string;
}

/** O cartão do seletor de cor: área de saturação e brilho, matiz, opacidade opcional, hexadecimal e amostras. */
export function ColorPickerPanel({
  value,
  defaultValue = "#5b8cff",
  onValueChange,
  alpha = false,
  presets,
  label,
  className,
}: ColorPickerPanelProps) {
  const { messages } = useSonido();
  const [inner, setInner] = useState<Hsv>(() => parseColor(defaultValue) ?? FALLBACK);
  const current = (value !== undefined ? parseColor(value) : null) ?? inner;
  const [hexText, setHexText] = useState(() => formatColor(current, alpha).toUpperCase());
  const [hexInvalid, setHexInvalid] = useState(false);
  const hexFocused = useRef(false);
  const presetRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const formatted = formatColor(current, alpha);
  useEffect(() => {
    if (!hexFocused.current) setHexText(formatted.toUpperCase());
  }, [formatted]);

  const update = (patch: Partial<Hsv>) => {
    const fixed: Hsv = {
      h: clamp(patch.h ?? current.h, 0, 359),
      s: clamp(patch.s ?? current.s, 0, 100),
      v: clamp(patch.v ?? current.v, 0, 100),
      a: alpha ? clamp(patch.a ?? current.a, 0, 100) : 100,
    };
    if (value === undefined) setInner(fixed);
    onValueChange?.(formatColor(fixed, alpha));
    if (!hexFocused.current) setHexText(formatColor(fixed, alpha).toUpperCase());
  };

  const ratioX = (e: ReactPointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return clamp((e.clientX - rect.left) / rect.width, 0, 1);
  };
  const ratioY = (e: ReactPointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return clamp((e.clientY - rect.top) / rect.height, 0, 1);
  };

  const dragProps = (apply: (ratio: number) => void) => ({
    onPointerDown: (e: ReactPointerEvent<HTMLElement>) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      apply(ratioX(e));
    },
    onPointerMove: (e: ReactPointerEvent<HTMLElement>) => {
      if (e.buttons & 1) apply(ratioX(e));
    },
  });

  const sliderKeys = (kind: "hue" | "alpha") => sliderKeyHandler(kind, current, update);
  const areaKeys = areaKeyHandler(current, update);

  const applyHex = (raw: string, live: boolean): boolean => {
    const parsed = parseColor(raw);
    if (!parsed) return false;
    const complete = /^#?[0-9a-f]{6}([0-9a-f]{2})?$/i.test(raw.trim()) || /^rgba?\(/i.test(raw.trim());
    if (!live || complete) {
      if (value === undefined) setInner({ ...parsed, a: alpha ? parsed.a : 100 });
      onValueChange?.(formatColor({ ...parsed, a: alpha ? parsed.a : 100 }, alpha));
      setHexInvalid(false);
      return true;
    }
    return false;
  };

  const [rNow, gNow, bNow] = hsvToRgb(current);
  const hueStops = [0, 60, 120, 180, 240, 300, 360]
    .map((h) => `rgb(${hsvToRgb({ h: h % 360, s: 100, v: 100, a: 100 }).join(" ")})`)
    .join(", ");
  const presetList = normalizePresets(presets);
  const selectedPreset = presetList.findIndex((p) => {
    const parsed = parseColor(p.value);
    return parsed ? formatColor(parsed, alpha) === formatted : false;
  });
  const rovingPreset = selectedPreset === -1 ? 0 : selectedPreset;

  const presetKeys = (index: number) => (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    let next = index;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = Math.min(presetList.length - 1, index + 1);
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = Math.max(0, index - 1);
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = presetList.length - 1;
    const preset = presetList[next];
    if (preset) {
      const parsed = parseColor(preset.value);
      if (parsed) update(parsed);
      presetRefs.current[next]?.focus();
    }
  };

  return (
    <div
      data-slot="color-picker-panel"
      role="group"
      aria-label={label ?? messages.color}
      className={cx("sn-colorpicker__panel", className)}
    >
      <div
        className="sn-colorpicker__area"
        role="slider"
        tabIndex={0}
        aria-label={messages.saturationBrightness(Math.round(current.s), Math.round(current.v))}
        aria-valuetext={messages.saturationBrightness(Math.round(current.s), Math.round(current.v))}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(current.s)}
        style={{
          background: `linear-gradient(to top, rgb(0 0 0), rgb(0 0 0 / 0)), linear-gradient(to right, rgb(255 255 255), rgb(${hsvToRgb({ h: current.h, s: 100, v: 100, a: 100 }).join(" ")}))`,
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          update({ s: Math.round(ratioX(e) * 100), v: Math.round((1 - ratioY(e)) * 100) });
        }}
        onPointerMove={(e) => {
          if (e.buttons & 1) update({ s: Math.round(ratioX(e) * 100), v: Math.round((1 - ratioY(e)) * 100) });
        }}
        onKeyDown={areaKeys}
      >
        <span
          className="sn-colorpicker__thumb"
          style={{ insetInlineStart: `calc(${current.s}% - 9px)`, insetBlockStart: `calc(${100 - current.v}% - 9px)` }}
          aria-hidden
        />
      </div>

      <div
        className="sn-colorpicker__hue"
        role="slider"
        tabIndex={0}
        aria-label={messages.hueLabel}
        aria-valuetext={messages.hueValue(Math.round(current.h))}
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={Math.round(current.h)}
        style={{ background: `linear-gradient(to right, ${hueStops})` }}
        {...dragProps((ratio) => update({ h: Math.round(ratio * 359) }))}
        onKeyDown={sliderKeys("hue")}
      >
        <span
          className="sn-colorpicker__thumb sn-colorpicker__thumb--slider"
          style={{ insetInlineStart: `calc(${(current.h / 359) * 100}% - 9px)` }}
          aria-hidden
        />
      </div>

      {alpha && (
        <div
          className="sn-colorpicker__alpha"
          role="slider"
          tabIndex={0}
          aria-label={messages.opacityLabel}
          aria-valuetext={messages.opacityValue(Math.round(current.a))}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(current.a)}
          {...dragProps((ratio) => update({ a: Math.round(ratio * 100) }))}
          onKeyDown={sliderKeys("alpha")}
        >
          <span
            className="sn-colorpicker__alpha-fill"
            style={{ background: `linear-gradient(to right, rgb(0 0 0 / 0), rgb(${rNow} ${gNow} ${bNow}))` }}
            aria-hidden
          />
          <span
            className="sn-colorpicker__thumb sn-colorpicker__thumb--slider"
            style={{ insetInlineStart: `calc(${current.a}% - 9px)` }}
            aria-hidden
          />
        </div>
      )}

      <div className="sn-colorpicker__hexrow">
        <span
          className="sn-colorpicker__preview"
          style={{ backgroundColor: `rgb(${rNow} ${gNow} ${bNow} / ${alpha ? current.a / 100 : 1})` }}
          aria-hidden
        />
        <input
          type="text"
          className={cx("sn-colorpicker__hex", hexInvalid && "sn-colorpicker__hex--invalid")}
          value={hexText}
          aria-label={messages.hexLabel}
          aria-invalid={hexInvalid || undefined}
          spellCheck={false}
          autoComplete="off"
          onFocus={() => {
            hexFocused.current = true;
            setHexText(formatted.toUpperCase());
          }}
          onChange={(e) => {
            setHexText(e.target.value);
            applyHex(e.target.value, true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              if (!applyHex(hexText, false)) setHexInvalid(true);
            }
          }}
          onBlur={() => {
            hexFocused.current = false;
            if (!applyHex(hexText, false)) setHexInvalid(false);
            setHexText(formatted.toUpperCase());
          }}
        />
      </div>

      {presetList.length > 0 && (
        <div className="sn-colorpicker__presets" role="radiogroup" aria-label={messages.themeColors}>
          {presetList.map((preset, i) => {
            const parsed = parseColor(preset.value);
            const rgb = parsed ? hsvToRgb(parsed) : null;
            return (
              <button
                key={`${preset.value}-${preset.label}`}
                type="button"
                role="radio"
                aria-checked={i === selectedPreset}
                aria-label={preset.label}
                title={preset.label}
                tabIndex={i === rovingPreset ? 0 : -1}
                ref={(el) => {
                  presetRefs.current[i] = el;
                }}
                className={cx("sn-colorpicker__preset", i === selectedPreset && "sn-colorpicker__preset--selected")}
                style={rgb ? { backgroundColor: `rgb(${rgb.join(" ")})` } : undefined}
                onClick={() => {
                  if (parsed) update(parsed);
                }}
                onKeyDown={presetKeys(i)}
              >
                <span className="sn-visually-hidden">{preset.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
