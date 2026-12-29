import { useSyncExternalStore } from "react";
import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events";
import { addons } from "storybook/preview-api";

export type StorybookDensity = "compact" | "comfortable" | "spacious";
export type StorybookDirection = "ltr" | "rtl";

export interface StorybookGlobals {
  theme: string;
  density: StorybookDensity;
  locale: string;
  dir: StorybookDirection;
}

export const DEFAULT_STORYBOOK_GLOBALS: StorybookGlobals = {
  theme: "dark",
  density: "comfortable",
  locale: "pt-BR",
  dir: "ltr",
};

const DENSITIES: StorybookDensity[] = ["compact", "comfortable", "spacious"];

export function normalizeGlobals(raw?: Record<string, unknown> | null): StorybookGlobals {
  const rawDensity = raw?.density as StorybookDensity | undefined;
  return {
    theme: typeof raw?.theme === "string" && raw.theme ? raw.theme : DEFAULT_STORYBOOK_GLOBALS.theme,
    density: rawDensity && DENSITIES.includes(rawDensity) ? rawDensity : DEFAULT_STORYBOOK_GLOBALS.density,
    locale: typeof raw?.locale === "string" && raw.locale ? raw.locale : DEFAULT_STORYBOOK_GLOBALS.locale,
    dir: raw?.dir === "rtl" ? "rtl" : "ltr",
  };
}

export function applyTheme(theme: string) {
  document.body?.classList.add("sn-body");
  const root = document.documentElement;
  if (!theme || theme === "dark") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
}

export function applyDensity(density: StorybookDensity) {
  const root = document.documentElement;
  if (density === "comfortable") root.removeAttribute("data-density");
  else root.dataset.density = density;
}

export function applyDocumentGlobals(raw?: Record<string, unknown> | null): StorybookGlobals {
  const globals = normalizeGlobals(raw);
  applyTheme(globals.theme);
  applyDensity(globals.density);
  document.documentElement.dir = globals.dir;
  document.documentElement.lang = globals.locale;
  return globals;
}

let current = DEFAULT_STORYBOOK_GLOBALS;
const listeners = new Set<() => void>();

function update(raw?: Record<string, unknown> | null) {
  const next = applyDocumentGlobals(raw);
  if (
    next.theme === current.theme &&
    next.density === current.density &&
    next.locale === current.locale &&
    next.dir === current.dir
  ) {
    return;
  }
  current = next;
  for (const listener of listeners) listener();
}

// Páginas de docs (LiveDocsPage e MDX) ficam fora dos decorators: o canal de globals aplica
// tema, densidade, idioma e direção na raiz e avisa os componentes do editor ao vivo.
if (typeof window !== "undefined") {
  const channel = addons.getChannel();
  const onGlobals = (event: { globals?: Record<string, unknown> }) => update(event?.globals);
  channel.on(SET_GLOBALS, onGlobals);
  channel.on(GLOBALS_UPDATED, onGlobals);
}

export function subscribeStorybookGlobals(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getStorybookGlobals() {
  return current;
}

export function useStorybookGlobals() {
  return useSyncExternalStore(subscribeStorybookGlobals, getStorybookGlobals, getStorybookGlobals);
}
