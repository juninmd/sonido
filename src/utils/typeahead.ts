export interface TypeaheadState {
  text: string;
  at: number;
}

/**
 * Busca por digitação em menus e listas (WAI-ARIA APG). Uma letra repetida percorre os itens que
 * começam com ela; letras seguidas dentro de 700 ms formam um prefixo. Devolve o índice do item ou -1.
 */
export function typeaheadIndex(
  labels: string[],
  current: number,
  state: TypeaheadState,
  key: string,
  now: number = Date.now(),
): number {
  if (key.length !== 1 || key === " ") return -1;
  if (now - state.at > 700) state.text = "";
  state.at = now;
  state.text += key.toLowerCase();
  const text = state.text;
  const single = text.length > 1 && [...text].every((c) => c === text[0]);
  const query = single ? text[0] : text;
  const start = text.length === 1 || single ? current + 1 : Math.max(current, 0);
  const n = labels.length;
  for (let k = 0; k < n; k++) {
    const i = (start + k) % n;
    if (labels[i].trim().toLowerCase().startsWith(query)) return i;
  }
  return -1;
}
