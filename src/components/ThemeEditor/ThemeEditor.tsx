import {
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { cx } from "../../utils/cx";
import { contrastRatio, ensureContrast } from "../../utils/theme";
import { useCopy } from "../../utils/useCopy";
import { useSonido } from "../SonidoProvider";
import "../Button/Button.css";
import "./ThemeEditor.css";

export type ThemeBase = "dark" | "light" | "hueco-mundo" | "canto" | "canto-claro" | "dracula" | "glass" | "aurora";
type ColorKey = "accent" | "accent-2" | "aqua" | "gold" | "bg" | "surface" | "text" | "on-accent";

/** Cores-base dos 8 temas (espelham tokens.css; um teste garante que não divergem). */
export const THEME_BASES: Record<ThemeBase, { label: string; colors: Record<ColorKey, string> }> = {
  dark: {
    label: "Brasa",
    colors: {
      accent: "#ff6a8e",
      "accent-2": "#a56bff",
      aqua: "#46f0c1",
      gold: "#ffc15e",
      bg: "#07080d",
      surface: "#0e111a",
      text: "#f4f1ea",
      "on-accent": "#ffffff",
    },
  },
  light: {
    label: "Alvorada",
    colors: {
      accent: "#c2255c",
      "accent-2": "#5b3fd9",
      aqua: "#09685f",
      gold: "#8f5c12",
      bg: "#f6f4f0",
      surface: "#ffffff",
      text: "#16141d",
      "on-accent": "#ffffff",
    },
  },
  "hueco-mundo": {
    label: "Hueco Mundo",
    colors: {
      accent: "#f6506d",
      "accent-2": "#d6d0c4",
      aqua: "#86efac",
      gold: "#fcd34d",
      bg: "#050506",
      surface: "#0c0c0f",
      text: "#ede9e0",
      "on-accent": "#ffffff",
    },
  },
  canto: {
    label: "Canto",
    colors: {
      accent: "#4ade80",
      "accent-2": "#38bdf8",
      aqua: "#2dd4bf",
      gold: "#fbbf24",
      bg: "#0a0f16",
      surface: "#111827",
      text: "#e2e8f0",
      "on-accent": "#071206",
    },
  },
  "canto-claro": {
    label: "Orvalho",
    colors: {
      accent: "#166534",
      "accent-2": "#0369a1",
      aqua: "#0f766e",
      gold: "#92400e",
      bg: "#f1f5f9",
      surface: "#ffffff",
      text: "#0f172a",
      "on-accent": "#ffffff",
    },
  },
  dracula: {
    label: "Drácula",
    colors: {
      accent: "#bd93f9",
      "accent-2": "#ff79c6",
      aqua: "#8be9fd",
      gold: "#ffb86c",
      bg: "#21222c",
      surface: "#282a36",
      text: "#f8f8f2",
      "on-accent": "#21222c",
    },
  },
  glass: {
    label: "Glass",
    colors: {
      accent: "#409cff",
      "accent-2": "#64d2ff",
      aqua: "#64d2ff",
      gold: "#ffd60a",
      bg: "#0b1019",
      surface: "#141c2b",
      text: "#f5f5f7",
      "on-accent": "#001026",
    },
  },
  aurora: {
    label: "Aurora",
    colors: {
      accent: "#ff9be4",
      "accent-2": "#8b7bff",
      aqua: "#5eead4",
      gold: "#fcd34d",
      bg: "#0b091c",
      surface: "#13102b",
      text: "#f1eefc",
      "on-accent": "#1a0614",
    },
  },
};

export const HEADING_FONTS = {
  bricolage: {
    label: "Bricolage Grotesque",
    stack: '"Bricolage Grotesque Variable", "Bricolage Grotesque", Inter, sans-serif',
  },
  inter: { label: "Inter", stack: '"Inter Variable", Inter, ui-sans-serif, sans-serif' },
  space: { label: "Space Grotesk", stack: '"Space Grotesk", Inter, sans-serif' },
  fraunces: { label: "Fraunces", stack: "Fraunces, Georgia, serif" },
} as const;
export type HeadingFont = keyof typeof HEADING_FONTS;

export interface ThemeEditorState {
  base: ThemeBase;
  colors: Record<ColorKey, string>;
  radius: number;
  font: HeadingFont;
}

/** Variáveis CSS do tema editado (cores, gradiente, anel de foco, raios e fonte de títulos). */
export function themeEditorVars({ colors: c, radius, font }: ThemeEditorState): Record<string, string> {
  const v: Record<string, string> = {};
  for (const [k, val] of Object.entries(c)) v[`--sn-color-${k}`] = val;
  return {
    ...v,
    "--sn-color-surface-2": `color-mix(in oklab, ${c.surface} 88%, ${c.text} 6%)`,
    "--sn-color-surface-hover": `color-mix(in oklab, ${c.surface} 82%, ${c.text} 10%)`,
    "--sn-color-border": `color-mix(in oklab, ${c.surface} 80%, ${c.text} 14%)`,
    "--sn-color-text-dim": `color-mix(in oklab, ${c.text} 72%, ${c.bg})`,
    "--sn-color-accent-solid": ensureContrast(c.accent, c["on-accent"]),
    "--sn-color-btn-primary-bg": `linear-gradient(180deg, ${ensureContrast(c.accent, c["on-accent"])}, color-mix(in oklab, ${ensureContrast(c.accent, c["on-accent"])} 84%, ${c.bg}))`,
    "--sn-color-btn-primary-fg": c["on-accent"],
    "--sn-color-btn-primary-border": `color-mix(in oklab, ${c.accent} 70%, ${c.text})`,
    "--sn-color-btn-primary-press": `color-mix(in oklab, ${c.accent} 55%, ${c.bg})`,
    "--sn-color-btn-secondary-bg": `color-mix(in oklab, ${c.surface} 88%, ${c.text} 6%)`,
    "--sn-color-btn-secondary-fg": c.text,
    "--sn-color-btn-secondary-border": `color-mix(in oklab, ${c.surface} 80%, ${c.text} 14%)`,
    "--sn-color-btn-secondary-hover": `color-mix(in oklab, ${c.surface} 82%, ${c.text} 10%)`,
    "--sn-gradient": `linear-gradient(135deg, ${c.accent}, ${c["accent-2"]})`,
    "--sn-gradient-soft": `linear-gradient(135deg, color-mix(in oklab, ${c.accent} 16%, transparent), transparent)`,
    "--sn-ring": `0 0 0 2px ${c["accent-2"]}, 0 0 0 5px color-mix(in oklab, ${c["accent-2"]} 30%, transparent)`,
    "--sn-radius-sm": `${Math.round(radius * 0.57)}px`,
    "--sn-radius-control": `${Math.round(radius * 0.86)}px`,
    "--sn-radius": `${radius}px`,
    "--sn-radius-lg": `${Math.round(radius * 1.43)}px`,
    "--sn-font-display": HEADING_FONTS[font].stack,
  };
}

/** CSS pronto para colar, com o seletor do tema. */
export function themeEditorCss(state: ThemeEditorState, name = "meu-tema"): string {
  const lines = Object.entries(themeEditorVars(state))
    .map(([k, v]) => `  ${k}: ${v};`)
    .join("\n");
  return `/* Tema "${name}" gerado no editor do Sonido. Base: ${state.base} */\n:root[data-theme="${name}"],\n.sn-theme-${name} {\n${lines}\n}\n`;
}

export interface ThemeEditorProps extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "className"> {
  defaultBase?: ThemeBase;
  /** Nome do tema no CSS gerado. */
  name?: string;
  /** Avisa a cada mudança com o estado e as variáveis. */
  onChange?: (state: ThemeEditorState, vars: Record<string, string>) => void;
  /** Mostra o botão "Aplicar na página" e recebe as variáveis ao clicar. */
  onApply?: (vars: Record<string, string>, state: ThemeEditorState) => void;
  /** Prévia própria (recebe o estado). Padrão: botões, card, campo e selos do Sonido. */
  renderPreview?: (state: ThemeEditorState) => ReactNode;
  className?: string;
}

const KEYS: [ColorKey, keyof ReturnType<typeof useSonido>["messages"]][] = [
  ["accent", "colorAccent"],
  ["accent-2", "colorFocus"],
  ["aqua", "colorProgress"],
  ["gold", "colorHighlight"],
  ["bg", "colorBg"],
  ["surface", "colorSurface"],
  ["text", "colorText"],
  ["on-accent", "colorOnAccent"],
];

/**
 * Editor de tema ao vivo: parte de um dos 8 temas, troca as cores, o raio e a fonte de títulos,
 * confere o contraste AA de cada par e gera o CSS com os tokens `--sn-*`.
 */
export function ThemeEditor({
  defaultBase = "dark",
  name = "meu-tema",
  onChange,
  onApply,
  renderPreview,
  className,
  ...rest
}: ThemeEditorProps) {
  const id = useId();
  const { messages } = useSonido();
  const [state, setState] = useState<ThemeEditorState>({
    base: defaultBase,
    colors: { ...THEME_BASES[defaultBase].colors },
    radius: 14,
    font: "bricolage",
  });
  const { state: copyState, copy } = useCopy(1600);
  const vars = useMemo(() => themeEditorVars(state), [state]);
  const css = useMemo(() => themeEditorCss(state, name), [state, name]);
  // onChange fica numa ref: callback inline novo a cada render não dispara o efeito de novo.
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  useEffect(() => {
    onChangeRef.current?.(state, vars);
  }, [state, vars]);

  const c = state.colors;
  const pairs: [string, number, number][] = [
    [`${messages.colorText} / ${messages.colorBg}`, contrastRatio(c.text, c.bg), 4.5],
    [`${messages.colorText} / ${messages.colorSurface}`, contrastRatio(c.text, c.surface), 4.5],
    [messages.colorOnAccent, contrastRatio(c["on-accent"], c.accent), 4.5],
    [`${messages.colorAccent} / ${messages.colorBg}`, contrastRatio(c.accent, c.bg), 3],
  ];
  const set = (patch: Partial<ThemeEditorState>) => setState((s) => ({ ...s, ...patch }));

  return (
    <div data-slot="theme-editor" {...rest} className={cx("sn-themeed", className)}>
      <div className="sn-themeed__controls">
        <fieldset className="sn-themeed__set">
          <legend className="sn-themeed__label">{messages.themeBase}</legend>
          <div className="sn-themeed__bases">
            {(Object.keys(THEME_BASES) as ThemeBase[]).map((b) => (
              <button
                key={b}
                type="button"
                className="sn-themeed__base"
                aria-pressed={state.base === b}
                onClick={() => set({ base: b, colors: { ...THEME_BASES[b].colors } })}
              >
                <i
                  aria-hidden
                  style={{
                    background: `linear-gradient(135deg, ${THEME_BASES[b].colors.accent}, ${THEME_BASES[b].colors.bg})`,
                  }}
                />
                {THEME_BASES[b].label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="sn-themeed__set">
          <legend className="sn-themeed__label">{messages.themeColors}</legend>
          {KEYS.map(([k, label]) => (
            <label key={k} className="sn-themeed__color" htmlFor={`${id}-${k}`}>
              <input
                id={`${id}-${k}`}
                type="color"
                value={c[k]}
                onChange={(e) => set({ colors: { ...c, [k]: e.target.value } })}
              />
              <span>{messages[label] as string}</span>
              <code>{c[k]}</code>
            </label>
          ))}
        </fieldset>
        <label className="sn-themeed__set" htmlFor={`${id}-r`}>
          <span className="sn-themeed__label">
            {messages.themeRadius} <code>{state.radius}px</code>
          </span>
          <input
            id={`${id}-r`}
            type="range"
            min={0}
            max={24}
            value={state.radius}
            onChange={(e) => set({ radius: Number(e.target.value) })}
          />
        </label>
        <label className="sn-themeed__set" htmlFor={`${id}-f`}>
          <span className="sn-themeed__label">{messages.themeHeadingFont}</span>
          <select
            id={`${id}-f`}
            className="sn-themeed__select"
            value={state.font}
            onChange={(e) => set({ font: e.target.value as HeadingFont })}
          >
            {(Object.keys(HEADING_FONTS) as HeadingFont[]).map((f) => (
              <option key={f} value={f}>
                {HEADING_FONTS[f].label}
              </option>
            ))}
          </select>
        </label>
        <div className="sn-themeed__actions">
          {onApply && (
            <button
              type="button"
              className="sn-button sn-button--primary sn-button--sm"
              onClick={() => onApply(vars, state)}
            >
              {messages.themeApply}
            </button>
          )}
          <button
            type="button"
            className="sn-button sn-button--ghost sn-button--sm"
            onClick={() => set({ colors: { ...THEME_BASES[state.base].colors }, radius: 14, font: "bricolage" })}
          >
            {messages.themeReset}
          </button>
        </div>
      </div>
      <div className="sn-themeed__out">
        <section
          className={cx("sn-themeed__preview", `sn-theme-${state.base}`)}
          style={vars as CSSProperties}
          aria-label={messages.themePreview}
        >
          <ul className="sn-themeed__pairs" aria-label={messages.contrast}>
            {pairs.map(([l, r, min]) => (
              <li key={l} data-ok={r >= min || undefined}>
                {l} {r.toFixed(1)}:1 {r >= 4.5 ? "AA" : r >= 3 ? "AA+" : messages.fail}
              </li>
            ))}
          </ul>
          {renderPreview ? (
            renderPreview(state)
          ) : (
            <div className="sn-themeed__demo">
              <p className="sn-themeed__h">{messages.themeYours}</p>
              <p className="sn-themeed__p">{messages.themeCaption}</p>
              <div className="sn-themeed__row">
                <span className="sn-themeed__btn">{messages.themeAction}</span>
                <span className="sn-themeed__btn sn-themeed__btn--2">{messages.themeSecondary}</span>
              </div>
              <div className="sn-themeed__bar">
                <i />
              </div>
            </div>
          )}
        </section>
        <div className="sn-themeed__css">
          {/* biome-ignore lint/a11y/noNoninteractiveTabindex: bloco rolável precisa ser alcançável pelo teclado */}
          <pre tabIndex={0} role="region" aria-label={messages.themeCss}>
            <code>{css}</code>
          </pre>
          <button type="button" className="sn-button sn-button--secondary sn-button--sm" onClick={() => copy(css)}>
            {copyState === "copied" ? messages.copied : messages.copy}
          </button>
          <span className="sn-visually-hidden" role="status">
            {copyState === "copied" ? messages.copied : copyState === "failed" ? messages.copyFailed : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
