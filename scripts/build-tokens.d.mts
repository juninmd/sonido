// Tipos de scripts/build-tokens.mjs, usados pelos testes.
export type Themes = Record<string, Record<string, string>>;
export function parseThemes(css: string): Themes;
// biome-ignore lint/suspicious/noExplicitAny: JSON no formato DTCG, conferido pelos testes
export function buildDtcg(themes: Themes): any;
export function buildTailwind(vars: Record<string, string>): string;
