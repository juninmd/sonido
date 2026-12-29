import { Button } from "@sonido/Button";
import { ThemeEditor } from "@sonido/ThemeEditor";
import type { ThemeEditorState } from "@sonido/ThemeEditor/theme-editor-data";
import { ThemeGenerator } from "@sonido/ThemeGenerator";
import { useEffect, useState } from "react";

const THEME_KEY = "sonido-theme";
const CUSTOM_KEY = "sonido-custom-theme";
const SAFE_KEY = /^--sn-[a-z0-9-]+$/;
const SAFE_VALUE = /[;{}<>]|url\s*\(/i;
const SAFE_SCHEME = /^(light|dark)$/;

/** Só tokens `--sn-*` e `color-scheme` light/dark: nada arbitrário vindo do localStorage. */
function sanitizeVars(input: Record<string, unknown>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(input)) {
    if (key !== "color-scheme" && !SAFE_KEY.test(key)) continue;
    if (typeof value !== "string" || value.length > 300 || SAFE_VALUE.test(value)) continue;
    if (key === "color-scheme" && !SAFE_SCHEME.test(value)) continue;
    out[key] = value;
  }
  return out;
}

function removeCustomVars() {
  const root = document.documentElement;
  for (const key of Array.from(root.style)) {
    if (key.startsWith("--sn-")) root.style.removeProperty(key);
  }
  root.style.colorScheme = "";
}

/**
 * Página Temas: gerador de cor da marca e editor completo. O editor aplica as variáveis no
 * `<html>` de todas as páginas, guarda em `localStorage` e volta ao tema do site ao resetar
 * ou ao escolher um tema no cabeçalho.
 */
export default function ThemeLab() {
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    const sync = () => setApplied(document.documentElement.dataset.theme === "custom");
    const onStorage = (e: StorageEvent) => {
      if (e.key === CUSTOM_KEY || e.key === THEME_KEY) sync();
    };
    sync();
    document.addEventListener("sonido-theme-changed", sync);
    window.addEventListener("storage", onStorage);
    return () => {
      document.removeEventListener("sonido-theme-changed", sync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const applyCustomTheme = (vars: Record<string, string>, _state: ThemeEditorState) => {
    const clean = sanitizeVars(vars);
    if (!Object.keys(clean).length) return;
    const root = document.documentElement;
    for (const [key, value] of Object.entries(clean)) {
      if (key === "color-scheme") root.style.colorScheme = value;
      else root.style.setProperty(key, value);
    }
    root.dataset.theme = "custom";
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(clean));
    } catch {}
    setApplied(true);
    document.dispatchEvent(new Event("sonido-theme-changed"));
  };

  const resetCustomTheme = () => {
    const root = document.documentElement;
    removeCustomVars();
    try {
      localStorage.removeItem(CUSTOM_KEY);
    } catch {}
    let preset = "auto";
    try {
      preset = localStorage.getItem(THEME_KEY) ?? "auto";
    } catch {}
    root.dataset.theme = preset === "custom" ? "auto" : preset;
    setApplied(false);
    document.dispatchEvent(new Event("sonido-theme-changed"));
  };

  return (
    <div className="site-themelab">
      <ThemeGenerator defaultColor="#0ea5e9" defaultMode="dark" />
      <section className="site-themelab__custom" aria-labelledby="site-custom-theme-title">
        <div className="site-themelab__head">
          <h3 id="site-custom-theme-title">Personalizar o site inteiro</h3>
          <p>
            Edite cores, raio e fonte de títulos e aplique em todas as páginas na hora. O tema fica guardado neste
            navegador; escolher um tema no cabeçalho remove o personalizado.
          </p>
        </div>
        {applied && (
          <div className="site-custombar" role="status">
            <span>Tema personalizado ativo neste navegador.</span>
            <Button variant="secondary" size="sm" onClick={resetCustomTheme}>
              Voltar aos temas do site
            </Button>
          </div>
        )}
        <ThemeEditor defaultBase="dark" onApply={applyCustomTheme} />
      </section>
    </div>
  );
}
