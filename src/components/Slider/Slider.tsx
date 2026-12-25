import { type CSSProperties, type HTMLAttributes, type ReactElement, useId } from "react";
import { cx } from "../../utils/cx";
import { useSonido } from "../SonidoProvider";
import "./Slider.css";

interface SliderBase extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "className" | "defaultValue"> {
  label: string;
  min?: number;
  max?: number;
  step?: number;
  format?: (n: number) => string;
  disabled?: boolean;
  /** Com `name`, o valor entra em formulários nativos; na faixa, início e fim vão sob o mesmo nome. */
  name?: string;
  className?: string;
}

/** Um valor: `value` é um número. */
export interface SliderProps extends SliderBase {
  value: number;
  onChange: (value: number) => void;
}

/**
 * Faixa com dois polegares: `value` é `[inicio, fim]`. O polegar de início nunca passa do de fim.
 * Use `thumbLabels` para traduzir os nomes lidos pelo leitor de tela.
 */
export interface SliderRangeProps extends SliderBase {
  value: number[];
  onChange: (value: number[]) => void;
  /** Nomes dos polegares para leitores de tela: [início, fim]. Padrão em português. */
  thumbLabels?: [string, string];
}

const PCT = (n: number, min: number, max: number) => (max > min ? ((n - min) / (max - min)) * 100 : 0);

/**
 * `<input type="range">` com trilho em gradiente e valor ao vivo.
 * Com `value` numérico é um controle de um valor; com `value` em array (dois números) vira uma faixa
 * de dois polegares, com o trecho entre eles preenchido.
 */
export function Slider(props: SliderProps): ReactElement;
export function Slider(props: SliderRangeProps): ReactElement;
export function Slider(props: SliderProps | SliderRangeProps) {
  if (Array.isArray(props.value)) return <SliderRange {...(props as SliderRangeProps)} />;
  return <SliderSingle {...(props as SliderProps)} />;
}

function SliderSingle({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  format = String,
  disabled,
  name,
  className,
  ...rest
}: SliderProps) {
  const id = useId();
  const pct = PCT(value, min, max);
  return (
    <div
      data-slot="slider"
      {...rest}
      className={cx("sn-slider", className)}
      style={{ ...rest.style, "--sn-pct": `${pct}%` } as CSSProperties}
    >
      <div className="sn-slider__meta">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id} className="sn-slider__value">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className="sn-slider__input"
        min={min}
        max={max}
        step={step}
        value={value}
        name={name}
        disabled={disabled}
        aria-valuetext={format(value)}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

function SliderRange({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  format = String,
  disabled,
  name,
  className,
  thumbLabels,
  ...rest
}: SliderRangeProps) {
  const { messages } = useSonido();
  const labels = thumbLabels ?? [messages.rangeStart, messages.rangeEnd];
  const id = useId();
  const labelId = `${id}-label`;
  const start = value[0] ?? min;
  const end = value[1] ?? max;
  const pStart = PCT(start, min, max);
  const pEnd = PCT(end, min, max);
  const common = { min, max, step, disabled, name };
  return (
    <div
      data-slot="slider"
      role="group"
      aria-labelledby={labelId}
      {...rest}
      className={cx("sn-slider sn-slider--range", className)}
      style={{ ...rest.style, "--sn-pct-start": `${pStart}%`, "--sn-pct-end": `${pEnd}%` } as CSSProperties}
    >
      <div className="sn-slider__meta">
        <span id={labelId}>{label}</span>
        <output htmlFor={`${id}-0 ${id}-1`} className="sn-slider__value">
          {format(start)} – {format(end)}
        </output>
      </div>
      <div className="sn-slider__track">
        <div className="sn-slider__fill" aria-hidden="true" />
        <input
          {...common}
          id={`${id}-0`}
          type="range"
          className="sn-slider__input sn-slider__input--range"
          aria-label={labels[0]}
          value={start}
          aria-valuetext={format(start)}
          style={{ zIndex: start === end && start >= max ? 3 : 2 }}
          onChange={(e) => onChange([Math.min(Number(e.target.value), end), end])}
        />
        <input
          {...common}
          id={`${id}-1`}
          type="range"
          className="sn-slider__input sn-slider__input--range"
          aria-label={labels[1]}
          value={end}
          aria-valuetext={format(end)}
          onChange={(e) => onChange([start, Math.max(Number(e.target.value), start)])}
        />
      </div>
    </div>
  );
}
