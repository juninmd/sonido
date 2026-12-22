/** Teto "redondo" para o eixo: 7.340 → 8.000. */
export function niceMax(m: number): number {
  if (m <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(m));
  const n = m / p;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * p;
}

/** Caminho suave (curva cúbica com tangentes horizontais) passando pelos pontos. */
export function smoothPath(pts: [number, number][]): string {
  if (!pts.length) return "";
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const mx = (x0 + x1) / 2;
    d += `C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`;
  }
  return d;
}

/** Eixo Y: do zero ao teto redondo. Com valores negativos (saldo, variação) desce abaixo do zero em passos iguais. */
export function axisScale(values: number[], ticks: number): { min: number; max: number; marks: number[] } {
  const high = Math.max(0, ...values);
  const low = Math.min(0, ...values);
  if (low === 0) {
    const max = niceMax(high);
    return { min: 0, max, marks: Array.from({ length: ticks + 1 }, (_, t) => (max / ticks) * t) };
  }
  const step = niceMax(Math.max(high, -low) / ticks);
  const below = Math.ceil(-low / step);
  const above = Math.ceil(high / step);
  return {
    min: -step * below,
    max: step * above,
    marks: Array.from({ length: below + above + 1 }, (_, t) => step * (t - below)),
  };
}
