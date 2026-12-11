import { type CSSProperties, type HTMLAttributes, useId, useMemo, useState } from "react";
import { cx } from "../../utils/cx";
import { contrastRatio, createTheme, themeToCss } from "../../utils/theme";
import { useCopy } from "../../utils/useCopy";
import { useSonido } from "../SonidoProvider";
import "./ThemeGenerator.css";

export interface ThemeGeneratorProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "className"> {
  /** Cor inicial. */
  defaultColor?: string;
  defaultMode?: "dark" | "light";
  /** Avisa a cada mudança com as variáveis geradas. */
  onChange?: (vars: Record<string, string>) => void;
  className?: string;
}

/** Escolha uma cor e veja o tema completo, com o contraste AA de cada par conferido e o CSS pronto. */
export function ThemeGenerator({
  defaultColor = "#4766ca",
  defaultMode = "dark",
  onChange,
  className,
  ...rest
}: ThemeGeneratorProps) {
  const id = useId();
  const { messages } = useSonido();
  const [color, setColor] = useState(defaultColor);
  const [mode, setMode] = useState(defaultMode);
  const { state: copyState, copy } = useCopy(1500);
  const vars = useMemo(() => createTheme({ accent: color, mode }), [color, mode]);
  const css = themeToCss(vars);
  const pairs: [string, string, string, number][] = [
    [messages.pairText, vars["--sn-color-text"], vars["--sn-color-surface"], 4.5],
    [messages.pairTextDim, vars["--sn-color-text-dim"], vars["--sn-color-surface-2"], 4.5],
    [messages.pairOnAccent, vars["--sn-color-on-accent"], vars["--sn-color-accent"], 4.5],
    [messages.pairAccent, vars["--sn-color-accent"], vars["--sn-color-surface"], 3],
    [messages.pairFocus, vars["--sn-color-accent-2"], vars["--sn-color-surface"], 3],
  ];
  return (
    <div data-slot="theme-generator" {...rest} className={cx("sn-themegen", className)}>
      <div className="sn-themegen__controls">
        <label htmlFor={id} className="sn-themegen__pick">
          <input
            id={id}
            type="color"
            value={color}
            onChange={(e) => {
              setColor(e.target.value);
              onChange?.(createTheme({ accent: e.target.value, mode }));
            }}
          />
          <span>
            {messages.themeBrand} <code>{color}</code>
          </span>
        </label>
        <fieldset className="sn-themegen__mode">
          <legend className="sn-visually-hidden">{messages.themeBase}</legend>
          {(["dark", "light"] as const).map((m) => (
            <label key={m} className={cx(mode === m && "is-on")}>
              <input
                type="radio"
                name={`${id}-mode`}
                value={m}
                checked={mode === m}
                onChange={() => {
                  setMode(m);
                  onChange?.(createTheme({ accent: color, mode: m }));
                }}
              />
              {m === "dark" ? messages.themeDark : messages.themeLight}
            </label>
          ))}
        </fieldset>
      </div>
      <div
        className="sn-themegen__preview"
        style={Object.fromEntries(Object.entries(vars).filter(([k]) => k.startsWith("--"))) as CSSProperties}
      >
        <p className="sn-themegen__h">{messages.themeYours}</p>
        <p className="sn-themegen__p">{messages.themeCaption}</p>
        <div className="sn-themegen__row">
          <span className="sn-themegen__btn">{messages.themeAction}</span>
          <span className="sn-themegen__btn sn-themegen__btn--ghost">{messages.themeSecondary}</span>
        </div>
      </div>
      <ul className="sn-themegen__checks" aria-label={messages.contrast}>
        {pairs.map(([name, fg, bg, min]) => {
          const r = contrastRatio(fg, bg);
          return (
            <li key={name} className={cx(r >= min ? "is-ok" : "is-bad")}>
              <span className="sn-themegen__sw" style={{ background: bg, color: fg }} aria-hidden>
                Aa
              </span>
              <span>{name}</span>
              <strong>
                {r.toFixed(1)}:1 {r >= min ? "AA" : messages.fail}
              </strong>
            </li>
          );
        })}
      </ul>
      <div className="sn-themegen__code">
        <pre
          // biome-ignore lint/a11y/noNoninteractiveTabindex: bloco rolável precisa de foco pelo teclado (axe)
          tabIndex={0}
          role="region"
          aria-label={messages.themeCss}
        >
          <code>{css}</code>
        </pre>
        <button type="button" className="sn-themegen__copy" onClick={() => copy(css)}>
          {copyState === "copied" ? messages.copied : messages.copy}
        </button>
        <span className="sn-visually-hidden" role="status">
          {copyState === "copied" ? messages.copied : copyState === "failed" ? messages.copyFailed : ""}
        </span>
      </div>
    </div>
  );
}
