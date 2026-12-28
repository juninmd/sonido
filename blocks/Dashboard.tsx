import {
  Badge,
  BarChart,
  Button,
  type Column,
  DataState,
  DataTable,
  formatBrl,
  NavRail,
  PageHeader,
  Sparkline,
} from "@juninmd/sonido";
import { type ReactNode, useState } from "react";
import { Icon } from "./icons";
import "./blocks.css";

/** Um pedido da tabela do painel. */
export interface Order {
  id: string;
  customer: string;
  total: number;
  status: "Pago" | "Pendente" | "Estornado";
}

export interface DashboardProps {
  /** Estado da carga dos pedidos. */
  status?: "ready" | "loading" | "error";
  /** Chamado em "Tentar de novo" quando a carga dos pedidos falha. */
  onRetry?: () => void;
  /** Nome do produto, mostrado no topo da navegação. */
  brand?: string;
  /**
   * Mostra a navegação própria do painel (barra lateral e, no celular, barra inferior).
   * Use `false` dentro de um app com casca própria (bloco `app-shell`).
   */
  nav?: boolean;
  orders?: Order[];
  /** Total de pedidos do indicador, quando a lista traz só a primeira página. Padrão: `orders.length`. */
  orderCount?: number;
  /** Vendas dos últimos 7 dias, em reais. */
  week?: { label: string; value: number }[];
  /**
   * Vendas da semana anterior, no mesmo formato de `week`. Com ela o painel mostra a variação da receita;
   * sem ela a linha de variação não aparece.
   */
  previousWeek?: { label: string; value: number }[];
}

const ORDERS: Order[] = [
  { id: "#1042", customer: "Ana Souza", total: 289.9, status: "Pago" },
  { id: "#1041", customer: "Bruno Lima", total: 74.5, status: "Pendente" },
  { id: "#1040", customer: "Carla Dias", total: 1290, status: "Pago" },
  { id: "#1039", customer: "Diego Alves", total: 59.9, status: "Estornado" },
  { id: "#1038", customer: "Elisa Rocha", total: 412.3, status: "Pago" },
];

const WEEK = [
  { label: "Seg", value: 3200 },
  { label: "Ter", value: 2800 },
  { label: "Qua", value: 4100 },
  { label: "Qui", value: 3900 },
  { label: "Sex", value: 5600 },
  { label: "Sáb", value: 6900 },
  { label: "Dom", value: 4700 },
];

/** R$ 3,2 mil: cabe sobre a barra até no celular. */
const compactBrl = (n: number) =>
  n >= 1000 ? `${(n / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil` : n.toLocaleString("pt-BR");

const TONE = { Pago: "success", Pendente: "warning", Estornado: "danger" } as const;

const COLUMNS: Column<Order>[] = [
  {
    key: "id",
    label: "Pedido",
    render: (o) => <span className="sn-blk-num sn-blk-nowrap">{o.id}</span>,
    sort: (o) => o.id,
  },
  {
    key: "customer",
    label: "Cliente",
    render: (o) => <span className="sn-blk-nowrap">{o.customer}</span>,
    sort: (o) => o.customer,
  },
  {
    key: "status",
    label: "Status",
    render: (o) => (
      <span className="sn-blk-nowrap">
        <Badge tone={TONE[o.status]} dot>
          {o.status}
        </Badge>
      </span>
    ),
  },
  {
    key: "total",
    label: "Total",
    align: "end",
    render: (o) => <span className="sn-blk-num sn-blk-nowrap">{formatBrl(o.total)}</span>,
    sort: (o) => o.total,
  },
];

type Section = "overview" | "orders" | "customers" | "settings";

const NAV: { key: Section; label: string; icon: ReactNode }[] = [
  { key: "overview", label: "Visão geral", icon: <Icon name="home" /> },
  { key: "orders", label: "Pedidos", icon: <Icon name="bag" /> },
  { key: "customers", label: "Clientes", icon: <Icon name="users" /> },
  { key: "settings", label: "Ajustes", icon: <Icon name="gear" /> },
];

const DAY_NAMES: Record<string, string> = {
  Seg: "Segunda",
  Ter: "Terça",
  Qua: "Quarta",
  Qui: "Quinta",
  Sex: "Sexta",
  Sáb: "Sábado",
  Dom: "Domingo",
};

/** Painel de vendas: navegação lateral, indicadores, gráfico da semana e últimos pedidos. */
export function Dashboard({
  brand = "Loja Sonido",
  orders = ORDERS,
  orderCount,
  week = WEEK,
  previousWeek,
  status = "ready",
  onRetry,
  nav = true,
}: DashboardProps) {
  const [section, setSection] = useState<Section>("overview");
  const revenue = week.reduce((s, d) => s + d.value, 0);
  const best = week.reduce((a, b) => (b.value > a.value ? b : a), week[0] ?? { label: "", value: 0 });
  const bestFull = { ...best, full: DAY_NAMES[best.label] ?? best.label };
  // Dentro da casca do app quem dá o <main> é ela; sozinho, o painel tem o seu.
  const Main = nav ? "main" : "div";
  const paid = orders.filter((o) => o.status === "Pago");
  const ticket = paid.length ? paid.reduce((s, o) => s + o.total, 0) / paid.length : 0;
  const previousRevenue = previousWeek?.reduce((s, d) => s + d.value, 0) ?? 0;
  const deltaPct =
    week.length > 0 && previousRevenue > 0 ? Math.round(((revenue - previousRevenue) / previousRevenue) * 100) : null;
  const deltaText =
    deltaPct === null
      ? null
      : deltaPct > 0
        ? `${deltaPct}% acima da semana passada`
        : deltaPct < 0
          ? `${-deltaPct}% abaixo da semana passada`
          : "Igual à semana passada";

  return (
    <div className="sn-blk sn-blk-dash-screen">
      <div className="sn-blk-dash" data-nav={nav ? undefined : "off"}>
        {nav && (
          <div className="sn-blk-dash-rail">
            <NavRail
              brand={<strong>{brand}</strong>}
              value={section}
              onChange={setSection}
              groups={[
                {
                  items: [
                    { key: "overview", label: "Visão geral", icon: <Icon name="home" /> },
                    { key: "orders", label: "Pedidos", icon: <Icon name="bag" />, badge: orders.length },
                    { key: "customers", label: "Clientes", icon: <Icon name="users" /> },
                    { key: "settings", label: "Ajustes", icon: <Icon name="gear" /> },
                  ],
                },
              ]}
            />
          </div>
        )}
        <Main className="sn-blk-dash-main">
          <PageHeader
            variant="plain"
            titleAs="h1"
            title="Vendas da semana"
            pills={
              <Badge tone="success" live>
                Ao vivo
              </Badge>
            }
            description="Últimos 7 dias, de segunda a domingo."
            actions={
              <Button size="sm" iconStart={<Icon name="plus" size={16} />}>
                Novo pedido
              </Button>
            }
          />
          <section className="sn-blk-headline" aria-label="Indicadores">
            <div className="sn-blk-hero-num">
              <p className="sn-blk-dim">Receita da semana</p>
              <p className="sn-blk-big">{formatBrl(revenue)}</p>
              {week.length === 0 ? (
                <p className="sn-blk-dim">Sem dados na semana</p>
              ) : (
                deltaText && (
                  <p className="sn-blk-delta" data-dir={deltaPct !== null && deltaPct < 0 ? "down" : "up"}>
                    {deltaText}
                  </p>
                )
              )}
            </div>
            <dl className="sn-blk-facts">
              <div>
                <dt>Pedidos</dt>
                <dd>{orderCount ?? orders.length}</dd>
              </div>
              <div>
                <dt>Ticket médio</dt>
                <dd>{formatBrl(ticket)}</dd>
              </div>
              <div>
                <dt>Conversão</dt>
                <dd>
                  3,8% <small>meta 3,5%</small>
                </dd>
              </div>
            </dl>
          </section>
          <div className="sn-blk-split">
            <section className="sn-blk-panel" aria-labelledby="sn-blk-week">
              <h2 className="sn-blk-h" id="sn-blk-week">
                {bestFull.full ? `${bestFull.full} foi o melhor dia` : "Receita da semana"}
              </h2>
              <DataState
                empty={week.length === 0}
                emptyTitle="Sem vendas registradas"
                emptyDescription="Os valores por dia aparecem aqui assim que houver vendas."
              >
                <BarChart
                  label="Receita por dia"
                  data={week}
                  height={180}
                  format={compactBrl}
                  highlight={bestFull.label}
                />
              </DataState>
            </section>
            <section className="sn-blk-panel" aria-labelledby="sn-blk-trend">
              <h2 className="sn-blk-h" id="sn-blk-trend">
                Visitas no site
              </h2>
              <p className="sn-blk-dim">Foram de 8 mil para 26 mil por dia em 9 dias.</p>
              <Sparkline
                label="Visitas diárias"
                data={[8, 12, 9, 14, 18, 16, 22, 21, 26]}
                width={560}
                height={148}
                area
                fluid
              />
            </section>
          </div>
          <section className="sn-blk-panel" aria-labelledby="sn-blk-orders">
            <h2 className="sn-blk-h" id="sn-blk-orders">
              Últimos pedidos
            </h2>
            <div className="sn-blk-scroll">
              <DataState
                loading={status === "loading"}
                error={status === "error" && "Não deu para carregar os pedidos. A conexão com a loja caiu."}
                onRetry={onRetry}
                empty={orders.length === 0}
                emptyTitle="Nenhum pedido nesta semana"
                emptyDescription="Quando alguém comprar, o pedido aparece aqui."
                emptyAction={<Button size="sm">Criar pedido manual</Button>}
              >
                <DataTable label="Últimos pedidos" columns={COLUMNS} rows={orders} rowKey={(o) => o.id} />
              </DataState>
            </div>
          </section>
        </Main>
        {/* No celular a navegação lateral some e vira esta barra inferior. */}
        {nav && (
          <nav className="sn-blk-tabbar" aria-label="Navegação principal">
            {NAV.map((n) => (
              <button
                key={n.key}
                type="button"
                className="sn-blk-tab"
                aria-current={section === n.key ? "page" : undefined}
                onClick={() => setSection(n.key)}
              >
                {n.icon}
                <span>{n.label}</span>
              </button>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
