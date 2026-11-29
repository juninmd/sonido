export interface FollowSystemThemeOptions {
  /** Tema usado quando o sistema está no modo escuro. Padrão: "dark". */
  dark?: string;
  /** Tema usado quando o sistema está no modo claro. Padrão: "light". */
  light?: string;
  /** Elemento que recebe `data-theme`. Padrão: `<html>`. */
  target?: HTMLElement;
}

/** Tema que corresponde à preferência do sistema agora (`prefers-color-scheme`). */
export function systemTheme({ dark = "dark", light = "light" }: FollowSystemThemeOptions = {}): string {
  if (typeof window === "undefined" || !window.matchMedia) return dark;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? light : dark;
}

/**
 * Aplica o tema do sistema e acompanha a troca de claro para escuro (e vice-versa) enquanto a página
 * estiver aberta. Devolve a função que para de acompanhar. Pode trocar o par: `{ dark: "dracula", light: "canto-claro" }`.
 */
export function followSystemTheme(options: FollowSystemThemeOptions = {}): () => void {
  if (typeof document === "undefined") return () => {};
  const target = options.target ?? document.documentElement;
  const apply = () => target.setAttribute("data-theme", systemTheme(options));
  apply();
  const mq = window.matchMedia?.("(prefers-color-scheme: light)");
  mq?.addEventListener?.("change", apply);
  return () => mq?.removeEventListener?.("change", apply);
}
