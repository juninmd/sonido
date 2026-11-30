export interface SimNode {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export interface SimEdge {
  source: string;
  target: string;
  /** Força da ligação, 0..1: mais forte puxa os nós para perto. */
  weight: number;
}

const REPEL = 1200;
const ATTRACT = 0.01;
const DAMPING = 0.85;
const CENTER_PULL = 0.002;
const MARGIN = 20;

/** Posição inicial determinística: nós em círculo, sem Math.random, para o layout não pular entre renders. */
export function seedPositions(ids: string[], w: number, h: number, prev?: Map<string, SimNode>): Map<string, SimNode> {
  const next = new Map<string, SimNode>();
  const r = Math.max(10, Math.min(w, h) / 3);
  ids.forEach((id, i) => {
    const old = prev?.get(id);
    const a = (i / Math.max(1, ids.length)) * Math.PI * 2;
    next.set(id, old ?? { id, x: w / 2 + Math.cos(a) * r, y: h / 2 + Math.sin(a) * r, vx: 0, vy: 0 });
  });
  return next;
}

/** Um passo da simulação: repulsão entre nós, mola nas arestas, atração ao centro e amortecimento. */
export function tick(nodes: Map<string, SimNode>, edges: SimEdge[], w: number, h: number) {
  const list = [...nodes.values()];
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i] as SimNode;
      const b = list[j] as SimNode;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1;
      const force = REPEL / (dist * dist);
      a.vx -= (dx / dist) * force;
      a.vy -= (dy / dist) * force;
      b.vx += (dx / dist) * force;
      b.vy += (dy / dist) * force;
    }
  }
  for (const e of edges) {
    const a = nodes.get(e.source);
    const b = nodes.get(e.target);
    if (!a || !b) continue;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy) || 1;
    const force = (dist - (80 + (1 - e.weight) * 120)) * ATTRACT;
    a.vx += (dx / dist) * force;
    a.vy += (dy / dist) * force;
    b.vx -= (dx / dist) * force;
    b.vy -= (dy / dist) * force;
  }
  for (const p of list) {
    p.vx = (p.vx + (w / 2 - p.x) * CENTER_PULL) * DAMPING;
    p.vy = (p.vy + (h / 2 - p.y) * CENTER_PULL) * DAMPING;
    p.x = Math.max(MARGIN, Math.min(w - MARGIN, p.x + p.vx));
    p.y = Math.max(MARGIN, Math.min(h - MARGIN, p.y + p.vy));
  }
}

/** Id do nó mais próximo de (x, y) dentro de `radius`, ou null. */
export function hitTest(nodes: Map<string, SimNode>, x: number, y: number, radius = 12): string | null {
  let best: string | null = null;
  let bestD = radius;
  for (const [id, p] of nodes) {
    const d = Math.hypot(p.x - x, p.y - y);
    if (d < bestD) {
      bestD = d;
      best = id;
    }
  }
  return best;
}
