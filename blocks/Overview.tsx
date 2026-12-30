import {
  AreaChart,
  Avatar,
  Badge,
  type Column,
  ColumnToggle,
  DataTable,
  formatBrl,
  PageHeader,
  ProgressButton,
  type ProgressButtonStatus,
  SegmentedBar,
  SegmentedControl,
  Stat,
  TextField,
  toneVar,
} from "@juninmd/sonido";
import { useEffect, useState } from "react";
import "./blocks.css";

/** Uma pessoa da tabela da equipe. */
export interface Member {
  id: string;
  name: string;
  email: string;
  role: string;
  type: "Efetivo" | "Contrato";
}

export interface OverviewProps {
  /** Nome na saudação. */
  userName?: string;
  members?: Member[];
  /** Chamado ao pedir o arquivo; a barra do botão acompanha a Promise. */
  onExport?: () => unknown;
}

type View = "revenue" | "expenses" | "profit";
type Range = "7" | "14" | "30";

const MEMBERS: Member[] = [
  { id: "1", name: "Ana Souza", email: "ana@exemplo.com", role: "Gerente de produto", type: "Efetivo" },
  { id: "2", name: "Bruno Lima", email: "bruno@exemplo.com", role: "Designer", type: "Contrato" },
  { id: "3", name: "Carla Dias", email: "carla@exemplo.com", role: "Diretora de tecnologia", type: "Efetivo" },
  { id: "4", name: "Diego Alves", email: "diego@exemplo.com", role: "Engenheiro", type: "Efetivo" },
  { id: "5", name: "Elisa Rocha", email: "elisa@exemplo.com", role: "Marketing", type: "Contrato" },
];

/** Série diária fixa (30 dias) para o exemplo não mudar a cada render. */
const SERIES: Record<View, number[]> = {
  revenue: Array.from({ length: 30 }, (_, i) => 5200 + i * 90 + ((i * 7) % 11) * 260),
  expenses: Array.from({ length: 30 }, (_, i) => 2100 + i * 25 + ((i * 5) % 9) * 140),
  profit: [],
};
SERIES.profit = SERIES.revenue.map((v, i) => v - (SERIES.expenses[i] ?? 0));

const VIEWS: { value: View; label: string }[] = [
  { value: "revenue", label: "Receita" },
  { value: "expenses", label: "Despesas" },
  { value: "profit", label: "Lucro" },
];

const sum = (list: number[]) => list.reduce((a, b) => a + b, 0);

const SOURCES = [
  { label: "Busca", value: 125202, tone: "accent" },
  { label: "Anúncios", value: 71876, tone: "aqua" },
  { label: "Indicação", value: 34778, tone: "gold" },
] as const;
const SESSIONS = sum(SOURCES.map((s) => s.value));

const COLUMNS: Column<Member>[] = [
  {
    key: "name",
    label: "Pessoa",
    sort: (m) => m.name,
    render: (m) => (
      <span className="sn-blk-person">
        <Avatar name={m.name} size={32} />
        <span>
          <strong>{m.name}</strong>
          <span className="sn-blk-dim">{m.email}</span>
        </span>
      </span>
    ),
  },
  { key: "role", label: "Cargo", sort: (m) => m.role, render: (m) => m.role },
  {
    key: "type",
    label: "Vínculo",
    render: (m) => <Badge tone={m.type === "Efetivo" ? "success" : "warning"}>{m.type}</Badge>,
  },
];

/** Visão geral: saudação, período, indicadores, gráfico, origem do tráfego e tabela da equipe. */
export function Overview({ userName = "Ana", members = MEMBERS, onExport }: OverviewProps) {
  const [view, setView] = useState<View>("revenue");
  const [range, setRange] = useState<Range>("14");
  const [query, setQuery] = useState("");
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState<ProgressButtonStatus>("idle");

  // Volta ao rótulo normal um tempo depois de terminar.
  useEffect(() => {
    if (status !== "done" && status !== "error") return;
    const t = setTimeout(() => setStatus("idle"), 3000);
    return () => clearTimeout(t);
  }, [status]);

  const download = async () => {
    setStatus("busy");
    try {
      await onExport?.();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  };

  const days = Number(range);
  const values = SERIES[view].slice(-days);
  const term = query.trim().toLowerCase();
  const rows = members.filter((m) => `${m.name} ${m.email} ${m.role}`.toLowerCase().includes(term));

  return (
    <div className="sn-blk">
      <main className="sn-blk-dash-main">
        <PageHeader
          variant="plain"
          titleAs="h1"
          title={`Bom dia, ${userName}`}
          description="Resumo do negócio no período escolhido."
          actions={
            <ProgressButton
              size="sm"
              status={status}
              progress={60}
              busyLabel={() => "Gerando"}
              doneLabel="Arquivo pronto"
              onClick={download}
            >
              Baixar relatório
            </ProgressButton>
          }
        />
        <div className="sn-blk-controls">
          <SegmentedControl label="Indicador do gráfico" options={VIEWS} value={view} onChange={setView} />
          <SegmentedControl
            label="Período"
            size="sm"
            options={[
              { value: "7", label: "7 dias" },
              { value: "14", label: "14 dias" },
              { value: "30", label: "30 dias" },
            ]}
            value={range}
            onChange={setRange}
          />
        </div>
        <section className="sn-blk-kpis" aria-label="Indicadores">
          {VIEWS.map((v) => (
            <Stat
              key={v.value}
              label={v.label}
              value={sum(SERIES[v.value].slice(-days))}
              format={formatBrl}
              trend={SERIES[v.value].slice(-days)}
            />
          ))}
        </section>
        <div className="sn-blk-split">
          <section className="sn-blk-panel" aria-labelledby="sn-blk-perf">
            <h2 className="sn-blk-h" id="sn-blk-perf">
              Desempenho
            </h2>
            <AreaChart
              label={`${VIEWS.find((v) => v.value === view)?.label} por dia`}
              labels={values.map((_, i) => `Dia ${30 - days + i + 1}`)}
              series={[{ name: VIEWS.find((v) => v.value === view)?.label ?? "", values }]}
              format={(n) => `${Math.round(n / 1000)} mil`}
              height={220}
            />
          </section>
          <section className="sn-blk-panel" aria-labelledby="sn-blk-source">
            <h2 className="sn-blk-h" id="sn-blk-source">
              Origem das visitas
            </h2>
            <p className="sn-blk-dim">{SESSIONS.toLocaleString("pt-BR")} sessões</p>
            <SegmentedBar label="Origem das visitas" legend={false} showPercent={false} segments={[...SOURCES]} />
            <ul className="sn-blk-shares">
              {SOURCES.map((s) => (
                <li key={s.label}>
                  <i style={{ background: toneVar(s.tone) }} aria-hidden />
                  {s.label}
                  <span className="sn-blk-dim">{s.value.toLocaleString("pt-BR")}</span>
                  <strong>{Math.round((s.value / SESSIONS) * 100)}%</strong>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <section className="sn-blk-panel" aria-labelledby="sn-blk-team">
          <h2 className="sn-blk-h" id="sn-blk-team">
            Equipe ({members.length})
          </h2>
          <div className="sn-blk-toolbar">
            <TextField
              label="Filtrar pessoas"
              hideLabel
              compact
              type="search"
              placeholder="Filtrar por nome ou cargo"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <ColumnToggle
              columns={[
                { key: "name", label: "Pessoa" },
                { key: "role", label: "Cargo" },
                { key: "type", label: "Vínculo" },
              ]}
              hiddenColumns={hidden}
              onChange={setHidden}
            />
          </div>
          <div className="sn-blk-scroll">
            <DataTable
              label="Equipe"
              columns={COLUMNS}
              hiddenColumns={hidden}
              rows={rows}
              rowKey={(m) => m.id}
              empty="Ninguém com esse nome ou cargo."
            />
          </div>
        </section>
      </main>
    </div>
  );
}
