import { type HTMLAttributes, type MouseEvent, useRef } from "react";
import { cx } from "../../utils/cx";
import { seriesTone, type Tone, toneVar } from "../../utils/tone";
import { useCanvasLoop } from "../../utils/useCanvasLoop";
import { useSonido } from "../SonidoProvider";
import { hitTest, type SimNode, seedPositions, tick } from "./forceModel";
import "./ForceGraph.css";

export interface GraphNode {
  id: string;
  label: string;
  /** Agrupa nós por cor; cada grupo ganha um tom da série e uma entrada na legenda. */
  group?: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  /** Força da correlação, 0..1: arestas fortes são mais grossas, opacas e curtas. */
  weight: number;
}

export interface ForceGraphProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  nodes: GraphNode[];
  edges: GraphEdge[];
  /** Clique (ou Enter na lista para teclado) em um nó. */
  onNodeClick?: (node: GraphNode) => void;
  /** Tom fixo por grupo; grupos sem entrada seguem a ordem padrão da série. */
  groupTones?: Record<string, Tone>;
  /** Altura em px. */
  height?: number;
  /** Rótulo acessível do grafo. */
  label: string;
  /** Mostrado quando não há nós. */
  emptyLabel?: string;
  /** Mostrado quando há nós mas nenhuma aresta. */
  noEdgesLabel?: string;
  /** Mostra a legenda dos grupos. */
  legend?: boolean;
  className?: string;
}

const MAX_LABEL = 40;

/**
 * Grafo de força em canvas, sem dependências: nós se repelem, arestas puxam conforme o peso.
 * Passe o mouse para ver o rótulo; a lista oculta dá acesso por teclado e leitor de tela.
 */
export function ForceGraph({
  nodes,
  edges,
  onNodeClick,
  groupTones,
  height = 400,
  label,
  emptyLabel,
  noEdgesLabel,
  legend = true,
  className,
  ...rest
}: ForceGraphProps) {
  const { messages } = useSonido();
  const empty = emptyLabel ?? messages.graphEmpty;
  const ref = useRef<HTMLCanvasElement>(null);
  const pos = useRef<Map<string, SimNode>>(new Map());
  const hover = useRef<string | null>(null);

  const groups = [...new Set(nodes.map((n) => n.group).filter((g): g is string => !!g))];
  const toneOf = (g?: string): Tone => (g ? seriesTone(groups.indexOf(g), groupTones?.[g]) : "neutral");

  useCanvasLoop(ref, () => {
    const css = getComputedStyle(ref.current as HTMLCanvasElement);
    const color = (t: Tone) => {
      const m = /var\((--[\w-]+)\)/.exec(toneVar(t));
      return (m && css.getPropertyValue(m[1] as string).trim()) || "#94a3b8";
    };
    const edgeColor = color("accent");
    const text = css.getPropertyValue("--sn-color-text").trim() || "#fff";
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const ids = nodes.map((n) => n.id);
    let sw = 0;
    let sh = 0;
    return {
      setup: (w, h) => {
        sw = w;
        sh = h;
        pos.current = seedPositions(ids, w, h, pos.current);
        // Quadro parado (reduced-motion) precisa de um layout já assentado.
        for (let i = 0; i < 200; i++) tick(pos.current, edges, w, h);
      },
      draw: ({ ctx, w, h, still }) => {
        if (!still) tick(pos.current, edges, sw || w, sh || h);
        for (const e of edges) {
          const a = pos.current.get(e.source);
          const b = pos.current.get(e.target);
          if (!a || !b) continue;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.globalAlpha = 0.18 + e.weight * 0.5;
          ctx.strokeStyle = edgeColor;
          ctx.lineWidth = 1 + e.weight * 2;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        for (const [id, p] of pos.current) {
          const n = byId.get(id);
          if (!n) continue;
          const on = hover.current === id;
          ctx.beginPath();
          ctx.arc(p.x, p.y, on ? 10 : 7, 0, Math.PI * 2);
          ctx.fillStyle = color(toneOf(n.group));
          ctx.fill();
          if (on) {
            ctx.strokeStyle = text;
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.font = "13px sans-serif";
            ctx.fillStyle = text;
            ctx.fillText(n.label.slice(0, MAX_LABEL), p.x + 14, p.y + 4);
          }
        }
      },
    };
  }, [nodes, edges, groupTones]);

  const at = (e: MouseEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return hitTest(pos.current, e.clientX - r.left, e.clientY - r.top);
  };

  if (nodes.length === 0) {
    return (
      <div
        data-slot="force-graph"
        {...rest}
        className={cx("sn-fgraph", "sn-fgraph--empty", className)}
        style={{ minHeight: height, ...rest.style }}
      >
        {empty}
      </div>
    );
  }

  return (
    <figure data-slot="force-graph" {...rest} className={cx("sn-fgraph", className)} aria-label={label}>
      {edges.length === 0 && noEdgesLabel && <p className="sn-fgraph__note">{noEdgesLabel}</p>}
      <canvas
        ref={ref}
        className="sn-fgraph__canvas"
        style={{ height }}
        aria-hidden
        onMouseMove={(e) => {
          hover.current = at(e);
        }}
        onMouseLeave={() => {
          hover.current = null;
        }}
        onClick={(e) => {
          const id = at(e);
          const node = id && nodes.find((n) => n.id === id);
          if (node) onNodeClick?.(node);
        }}
      />
      {onNodeClick && (
        <ul className="sn-visually-hidden-focusable sn-fgraph__keys">
          {nodes.map((n) => (
            <li key={n.id}>
              <button type="button" onClick={() => onNodeClick(n)}>
                {n.label}
              </button>
            </li>
          ))}
        </ul>
      )}
      {!onNodeClick && (
        // Alternativa em texto do canvas: cada nó com seu grupo e os nós ligados a ele.
        <ul className="sn-visually-hidden" aria-label={label}>
          {nodes.map((n) => {
            const linked = edges
              .filter((e) => e.source === n.id || e.target === n.id)
              .map((e) => nodes.find((o) => o.id === (e.source === n.id ? e.target : e.source))?.label)
              .filter(Boolean);
            return (
              <li key={n.id}>
                {n.label}
                {n.group ? ` (${n.group})` : ""}
                {linked.length > 0 ? `: ${linked.join(", ")}` : ""}
              </li>
            );
          })}
        </ul>
      )}
      {legend && groups.length > 0 && (
        <ul className="sn-fgraph__legend">
          {groups.map((g) => (
            <li key={g}>
              <i style={{ background: toneVar(toneOf(g)) }} aria-hidden />
              {g}
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}
