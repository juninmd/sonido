/** Ordem de coluna: texto segue o idioma ("Ágata" antes de "Bruno", "Item 2" antes de "Item 10"); o resto, `<` e `>`. */
export function compareCells(a: string | number, b: string | number, locale: string): number {
  if (typeof a === "string" && typeof b === "string") return a.localeCompare(b, locale, { numeric: true });
  return a < b ? -1 : a > b ? 1 : 0;
}
