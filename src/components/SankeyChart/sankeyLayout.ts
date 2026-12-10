export interface SankeyLink {
  from: string;
  to: string;
  value: number;
}

export interface SankeyNode {
  name: string;
  column: number;
  value: number;
  y: number;
  height: number;
}

export interface SankeyRibbon extends SankeyLink {
  /** Topo da faixa na saída e na chegada, e espessura. */
  y0: number;
  y1: number;
  size: number;
}

/** Posiciona nós em colunas (pela distância da origem) e as faixas dentro de cada nó. Ciclos são ignorados. */
export function sankeyLayout(input: SankeyLink[], height: number, maxGap = 12) {
  const links = input.filter((l) => l.value > 0 && l.from !== l.to);
  const names = [...new Set(links.flatMap((l) => [l.from, l.to]))];
  const column = new Map(names.map((n) => [n, 0]));
  // Caminho mais longo; o limite de voltas impede que um ciclo rode para sempre.
  for (let pass = 0; pass < names.length; pass++) {
    for (const l of links) {
      const next = (column.get(l.from) ?? 0) + 1;
      if (next > (column.get(l.to) ?? 0) && next < names.length) column.set(l.to, next);
    }
  }
  const total = (name: string, side: "from" | "to") => links.reduce((s, l) => (l[side] === name ? s + l.value : s), 0);
  const nodes: SankeyNode[] = names.map((name) => ({
    name,
    column: column.get(name) ?? 0,
    value: Math.max(total(name, "from"), total(name, "to")),
    y: 0,
    height: 0,
  }));
  const columns = Math.max(0, ...nodes.map((n) => n.column)) + 1;
  const groups = Array.from({ length: columns }, (_, c) => nodes.filter((n) => n.column === c));
  // O vão encolhe quando uma coluna tem nós demais; nunca consome mais que metade da altura.
  const gap = Math.min(maxGap, height / (2 * Math.max(1, ...groups.map((g) => g.length))));
  // Uma escala só: a coluna mais cheia define quantos px vale cada unidade.
  const scale = Math.min(
    ...groups.map((g) => (height - gap * (g.length - 1)) / (g.reduce((s, n) => s + n.value, 0) || 1)),
  );
  for (const group of groups) {
    const used = group.reduce((s, n) => s + n.value * scale, 0) + gap * (group.length - 1);
    let y = (height - used) / 2;
    for (const node of group) {
      node.y = y;
      node.height = node.value * scale;
      y += node.height + gap;
    }
  }
  const byName = new Map(nodes.map((n) => [n.name, n]));
  const out = new Map<string, number>();
  const into = new Map<string, number>();
  const ribbons: SankeyRibbon[] = links.map((l) => {
    const size = l.value * scale;
    const y0 = (byName.get(l.from)?.y ?? 0) + (out.get(l.from) ?? 0);
    const y1 = (byName.get(l.to)?.y ?? 0) + (into.get(l.to) ?? 0);
    out.set(l.from, (out.get(l.from) ?? 0) + size);
    into.set(l.to, (into.get(l.to) ?? 0) + size);
    return { ...l, y0, y1, size };
  });
  return { nodes, ribbons, columns };
}
