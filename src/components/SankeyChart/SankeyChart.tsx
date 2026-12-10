import { type HTMLAttributes, type ReactNode, useState } from "react";
import { cx } from "../../utils/cx";
import { useSize } from "../../utils/useSize";
import { DataState } from "../DataState/DataState";
import { useSonido } from "../SonidoProvider";
import { type SankeyLink, sankeyLayout } from "./sankeyLayout";
import "./SankeyChart.css";

export interface SankeyChartProps extends Omit<HTMLAttributes<HTMLElement>, "className"> {
  /** Cada fluxo: de onde, para onde e quanto. */
  links: SankeyLink[];
  /** Título acessível; também é a legenda da tabela oculta. */
  label: string;
  format?: (n: number) => string;
  height?: number;
  loading?: boolean;
  error?: boolean | ReactNode;
  onRetry?: () => void;
  className?: string;
}

const NODE = 10;

/** Fluxo de um total entre etapas: a espessura de cada faixa é o valor. */
export function SankeyChart({
  links,
  label,
  format = String,
  height = 240,
  loading,
  error,
  onRetry,
  className,
  ...rest
}: SankeyChartProps) {
  const { messages } = useSonido();
  const [setRef, size] = useSize<HTMLDivElement>();
  const [active, setActive] = useState<string | null>(null);
  const width = size.width || 600;
  const { nodes, ribbons, columns } = sankeyLayout(links, height);
  const x = (column: number) => (columns > 1 ? (column * (width - NODE)) / (columns - 1) : 0);
  const byName = new Map(nodes.map((n) => [n.name, n]));
  const hovered = ribbons.find((r, i) => `${r.from}>${r.to}#${i}` === active);
  const t = messages.flow;
  return (
    <DataState loading={loading} error={error} onRetry={onRetry} empty={nodes.length === 0} minHeight={`${height}px`}>
      <figure data-slot="sankey-chart" className={cx("sn-sankey", className)} {...rest}>
        <p className="sn-sankey__readout" aria-hidden="true">
          {hovered ? `${hovered.from} → ${hovered.to}: ${format(hovered.value)}` : label}
        </p>
        <div ref={setRef} className="sn-sankey__plot" aria-hidden="true">
          <svg width={width} height={height} className="sn-sankey__svg" aria-hidden="true">
            {ribbons.map((r, i) => {
              const a = byName.get(r.from);
              const b = byName.get(r.to);
              if (!a || !b) return null;
              const left = x(a.column) + NODE;
              const right = x(b.column);
              const mid = (left + right) / 2;
              const key = `${r.from}>${r.to}#${i}`;
              return (
                <path
                  key={key}
                  className={cx("sn-sankey__ribbon", active === key && "sn-sankey__ribbon--on")}
                  d={`M${left} ${r.y0}C${mid} ${r.y0} ${mid} ${r.y1} ${right} ${r.y1}v${r.size}C${mid} ${r.y1 + r.size} ${mid} ${r.y0 + r.size} ${left} ${r.y0 + r.size}Z`}
                  onPointerEnter={() => setActive(key)}
                  onPointerLeave={() => setActive(null)}
                />
              );
            })}
            {nodes.map((n) => (
              <rect
                key={n.name}
                className="sn-sankey__node"
                x={x(n.column)}
                y={n.y}
                width={NODE}
                height={Math.max(1, n.height)}
                rx={3}
              />
            ))}
          </svg>
          {nodes.map((n) => {
            const last = n.column === columns - 1;
            return (
              <span
                key={n.name}
                className="sn-sankey__label"
                style={{
                  top: n.y + n.height / 2,
                  ...(last ? { right: NODE + 6 } : { left: x(n.column) + NODE + 6 }),
                }}
              >
                {n.name} <b>{format(n.value)}</b>
              </span>
            );
          })}
        </div>
        {/* O div recorta: uma tabela sozinha ignora a largura de 1px e vazaria no celular. */}
        <div className="sn-visually-hidden">
          <table>
            <caption>{label}</caption>
            <thead>
              <tr>
                <th scope="col">{t.from}</th>
                <th scope="col">{t.to}</th>
                <th scope="col">{t.value}</th>
              </tr>
            </thead>
            <tbody>
              {links.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: o mesmo par pode se repetir
                <tr key={`${l.from}>${l.to}#${i}`}>
                  <td>{l.from}</td>
                  <td>{l.to}</td>
                  <td>{format(l.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </figure>
    </DataState>
  );
}
