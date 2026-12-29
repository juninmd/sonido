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
import { contrastRatio } from "../../utils/theme";
import { useCopy } from "../../utils/useCopy";
import { useSonido } from "../SonidoProvider";
import "../Button/Button.css";
import "./ThemeEditor.css";
import {
  type ColorKey,
  HEADING_FONTS,
  type HeadingFont,
  THEME_BASES,
  type ThemeBase,
  type ThemeEditorState,
  themeEditorCss,
  themeEditorVars,
} from "./theme-editor-data";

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
 * Editor de tema ao vivo: parte de um dos 10 temas, troca as cores, o raio e a fonte de títulos,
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
  // `color-scheme` é propriedade nativa no style inline; as demais são custom properties --sn-*.
  const previewStyle = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(vars).map(([key, value]) => [key === "color-scheme" ? "colorScheme" : key, value]),
      ) as CSSProperties,
    [vars],
  );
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
          style={previewStyle}
          aria-label={messages.themePreview}
        >
          <ul className="sn-themeed__pairs" aria-label={messages.contrast}>
            {pairs.map(([l, r, min]) => (
              <li key={l} data-ok={r >= min || undefined}>
                {l} {r.toFixed(1)}:1 {r >= min ? "AA" : messages.fail}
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
