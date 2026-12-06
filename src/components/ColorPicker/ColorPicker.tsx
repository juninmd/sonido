import {
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import { hexToRgb, rgbToHex } from "../../utils/theme";
import { Popover } from "../Popover";
import { useSonido } from "../SonidoProvider";
import "../TextField/TextField.css";
import "./ColorPicker.css";

export interface ColorPreset {
  value: string;
  label: string;
}

type PresetInput = string | ColorPreset;

interface Hsv {
  /** 0 a 359. */
  h: number;
  /** 0 a 100. */
  s: number;
  /** 0 a 100. */
  v: number;
  /** 0 a 100. */
  a: number;
}

const FALLBACK: Hsv = { h: 217, s: 90, v: 100, a: 100 };
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

function rgbToHsv(r255: number, g255: number, b255: number, a255 = 255): Hsv {
  const r = r255 / 255;
  const g = g255 / 255;
  const b = b255 / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d > 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  // Sem arredondar: hex → HSV → hex precisa voltar ao valor exato.
  return {
    h: h % 360,
    s: max === 0 ? 0 : (d / max) * 100,
    v: max * 100,
    a: (a255 / 255) * 100,
  };
}

function hsvToRgb({ h, s, v }: Hsv): [number, number, number] {
  const sn = s / 100;
  const vn = v / 100;
  const c = vn * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = vn - c;
  const [r, g, b] =
    h < 60
      ? [c, x, 0]
      : h < 120
        ? [x, c, 0]
        : h < 180
          ? [0, c, x]
          : h < 240
            ? [0, x, c]
            : h < 300
              ? [x, 0, c]
              : [c, 0, x];
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}

function parseColor(raw: string): Hsv | null {
  const text = raw.trim().toLowerCase();
  const rgbFn = text.match(/^rgba?\(\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
  if (rgbFn) {
    const alphaRaw = rgbFn[4];
    const a =
      alphaRaw === undefined
        ? 255
        : Math.round((alphaRaw.endsWith("%") ? Number.parseFloat(alphaRaw) / 100 : Number.parseFloat(alphaRaw)) * 255);
    return rgbToHsv(Number(rgbFn[1]), Number(rgbFn[2]), Number(rgbFn[3]), clamp(a, 0, 255));
  }
  if (/^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(text)) {
    const hex = text.slice(1);
    const short = hex.length <= 4;
    const [r, g, b] = hexToRgb(short ? `#${[...hex.slice(0, 3)].map((c) => c + c).join("")}` : text);
    let a = 255;
    if (hex.length === 4) a = Number.parseInt(hex[3] + hex[3], 16);
    if (hex.length === 8) a = Number.parseInt(hex.slice(6), 16);
    return rgbToHsv(r, g, b, a);
  }
  return null;
}

function formatColor(hsv: Hsv, useAlpha: boolean): string {
  const base = rgbToHex(hsvToRgb(hsv));
  if (!useAlpha || hsv.a >= 100) return base;
  return `${base}${Math.round((hsv.a / 100) * 255)
    .toString(16)
    .padStart(2, "0")}`;
}

function normalizePresets(presets: PresetInput[] | undefined): ColorPreset[] {
  return (presets ?? []).map((p) => (typeof p === "string" ? { value: p, label: p } : p));
}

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

  const sliderKeys = (kind: "hue" | "alpha") => (e: ReactKeyboardEvent<HTMLElement>) => {
    const step = e.shiftKey ? 10 : 1;
    const apply = (next: number) => {
      if (kind === "hue") update({ h: next });
      else update({ a: next });
    };
    const valueNow = kind === "hue" ? current.h : current.a;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      apply(valueNow + step);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      apply(valueNow - step);
    } else if (e.key === "PageUp") {
      e.preventDefault();
      apply(valueNow + 10);
    } else if (e.key === "PageDown") {
      e.preventDefault();
      apply(valueNow - 10);
    } else if (e.key === "Home") {
      e.preventDefault();
      apply(0);
    } else if (e.key === "End") {
      e.preventDefault();
      apply(kind === "hue" ? 359 : 100);
    }
  };

  const areaKeys = (e: ReactKeyboardEvent<HTMLElement>) => {
    const step = e.shiftKey ? 10 : 1;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      update({ s: current.s + step });
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      update({ s: current.s - step });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      update({ v: current.v + step });
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      update({ v: current.v - step });
    } else if (e.key === "PageUp") {
      e.preventDefault();
      update({ v: current.v + 10 });
    } else if (e.key === "PageDown") {
      e.preventDefault();
      update({ v: current.v - 10 });
    } else if (e.key === "Home") {
      e.preventDefault();
      update({ s: 0 });
    } else if (e.key === "End") {
      e.preventDefault();
      update({ s: 100 });
    }
  };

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
      {name && <input type="hidden" name={name} value={hex} readOnly />}
    </span>
  );
}
