// Tipos de scripts/build-tokens.mjs, usados pelos testes.
export type Themes = Record<string, Record<string, string>>;
export function parseThemes(css: string): Themes;
// biome-ignore lint/suspicious/noExplicitAny: JSON no formato DTCG, conferido pelos testes
export function buildDtcg(themes: Themes): any;
export function buildTailwind(vars: Record<string, string>): string;
// biome-ignore lint/suspicious/noExplicitAny: JSON no formato DTCG 2025.10, conferido pelos testes
export function buildDtcgStrict(themes: Themes): any;
export type DtcgColor = { colorSpace: "srgb"; components: number[]; hex: string; alpha?: number };
export function dtcgColor(raw: string): DtcgColor | null;
