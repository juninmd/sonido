/** O elemento está num trecho da direita para a esquerda (`dir="rtl"`)? */
export const isRtl = (el: Element): boolean => getComputedStyle(el).direction === "rtl";

/** Tecla na ordem de leitura: em RTL troca ← com →, para "próximo" seguir o que está na tela. */
export function arrowKey(key: string, el: Element): string {
  if ((key !== "ArrowLeft" && key !== "ArrowRight") || !isRtl(el)) return key;
  return key === "ArrowLeft" ? "ArrowRight" : "ArrowLeft";
}
