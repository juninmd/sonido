/** Hue estável (0–359) a partir de um texto (djb2), para placeholders coloridos. */
export function hueFrom(text: string): number {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return Math.abs(h) % 360;
}

/** Primeiro caractere visível: `texto[0]` parte emoji e bandeira ao meio e vira "�" na tela. */
function firstGrapheme(word: string): string {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    for (const { segment } of new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(word)) return segment;
  }
  return Array.from(word)[0] ?? "";
}

/** Iniciais de até duas palavras. */
export function initials(text: string): string {
  return text
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => firstGrapheme(w).toUpperCase())
    .join("");
}
