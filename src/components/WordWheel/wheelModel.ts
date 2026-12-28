import type { Tone } from "../../utils/tone";

export const TAU = Math.PI * 2;
export const RINGS = 3;
/** Raio de cada anel (do externo ao interno), em % da largura da roda. */
export const RING_RADIUS = [45, 34, 23];

export interface WheelItem {
  /** Identidade estável do item. */
  id: string;
  label: string;
  /** Peso: os maiores ocupam o anel externo e saem com letra maior. */
  score: number;
  tone?: Tone;
}

export interface WheelWord {
  item: WheelItem;
  /** Posição na roda, em radianos no sentido horário a partir do topo. */
  angle: number;
  /** 0 = anel externo. */
  ring: number;
  /** Peso relativo ao maior item, 0..1. */
  rel: number;
}

/** Quantas palavras cabem em cada anel: proporcional à circunferência. */
export function ringCounts(n: number): number[] {
  if (n <= 6) return [n, 0, 0];
  const total = RING_RADIUS.reduce((a, b) => a + b, 0);
  const counts = RING_RADIUS.map((w) => Math.floor((n * w) / total));
  let left = n - counts.reduce((a, b) => a + b, 0);
  for (let i = 0; left > 0; i = (i + 1) % RINGS, left--) counts[i]++;
  return counts;
}

/** Ordena por peso, põe os maiores no anel externo e escalona os anéis para os rótulos não se alinharem. */
export function layoutWheel(items: WheelItem[], max = 24): WheelWord[] {
  const ranked = [...items].sort((a, b) => b.score - a.score).slice(0, Math.max(0, max));
  const top = Math.max(1e-9, ranked[0]?.score ?? 1);
  const words: WheelWord[] = [];
  let k = 0;
  ringCounts(ranked.length).forEach((count, ring) => {
    // Anéis externo e médio se alinham só na horizontal (0°/180°), onde a caixa do rótulo não
    // cresce; o interno sai a 45° para não empilhar três palavras no mesmo eixo.
    const offset = ring === 2 ? Math.PI / 4 : 0;
    for (let j = 0; j < count; j++, k++) {
      const item = ranked[k] as WheelItem;
      words.push({
        item,
        angle: offset + (j / count) * TAU,
        ring,
        rel: Math.max(0, Math.min(1, item.score / top)),
      });
    }
  });
  return words;
}

/** Índices em ordem horária a partir do topo, para as setas do teclado. */
export function clockwiseOrder(words: WheelWord[]): number[] {
  return words
    .map((w, i) => [((w.angle % TAU) + TAU) % TAU, i] as const)
    .sort((a, b) => a[0] - b[0] || a[1] - b[1])
    .map(([, i]) => i);
}

/** Ângulo em (-π, π]. */
export function wrap(a: number): number {
  const r = (((a + Math.PI) % TAU) + TAU) % TAU;
  return r === 0 ? Math.PI : r - Math.PI;
}

/** Distância angular de uma palavra ao ponteiro (12 horas), 0..π. */
export function distanceFromTop(angle: number, rotation: number): number {
  return Math.abs(wrap(angle + rotation));
}

/** Índice da palavra sob o ponteiro para uma rotação. */
export function nearestToTop(words: WheelWord[], rotation: number): number {
  let best = -1;
  let bestD = Number.POSITIVE_INFINITY;
  for (let i = 0; i < words.length; i++) {
    const d = distanceFromTop((words[i] as WheelWord).angle, rotation);
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  }
  return best;
}

/** Rotação que leva `angle` ao topo pelo caminho mais curto. */
export function rotationFor(angle: number, rotation: number): number {
  return rotation + wrap(-angle - rotation);
}
