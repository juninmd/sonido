export type FocusTarget = { kind: "chip"; index: number } | { kind: "input" } | null;

/** O que separa um chip do outro ao digitar ou colar. */
export const tagDelimiter = (splitOnSpace: boolean) => (splitOnSpace ? /[\s,;]+/ : /[,\n\r;]+/);

/** Para onde o foco vai com a tecla no chip `index` de `count`; `null` se a tecla não navega. */
export function chipFocus(key: string, index: number, count: number): FocusTarget {
  const chip = (i: number): FocusTarget => (i >= 0 && i < count ? { kind: "chip", index: i } : { kind: "input" });
  if (key === "ArrowLeft") return chip(index - 1);
  if (key === "ArrowRight") return chip(index + 1);
  if (key === "Home") return chip(0);
  if (key === "End") return chip(count - 1);
  return key === "Escape" ? { kind: "input" } : null;
}
