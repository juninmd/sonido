import {
  Badge,
  BarChart,
  Button,
  type Column,
  DataTable,
  formatBrl,
  NavRail,
  PageHeader,
  Sparkline,
  StatTile,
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
  /** Nome do produto, mostrado no topo da navegação. */
  brand?: string;
  orders?: Order[];
  /** Vendas dos últimos 7 dias, em reais. */
  week?: { label: string; value: number }[];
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
  { key: "id", label: "Pedido", render: (o) => o.id, sort: (o) => o.id },
  { key: "customer", label: "Cliente", render: (o) => o.customer, sort: (o) => o.customer },
  {
    key: "status",
    label: "Status",
    render: (o) => (
      <Badge tone={TONE[o.status]} dot>
        {o.status}
      </Badge>
    ),
  },
  { key: "total", label: "Total", align: "end", render: (o) => formatBrl(o.total), sort: (o) => o.total },
];

type Section = "overview" | "orders" | "customers" | "settings";

const NAV: { key: Section; label: string; icon: ReactNode }[] = [
  { key: "overview", label: "Visão geral", icon: <Icon name="home" /> },
  { key: "orders", label: "Pedidos", icon: <Icon name="bag" /> },
  { key: "customers", label: "Clientes", icon: <Icon name="users" /> },
  { key: "settings", label: "Ajustes", icon: <Icon name="gear" /> },
];

/** Painel de vendas: navegação lateral, indicadores, gráfico da semana e últimos pedidos. */
export function Dashboard({ brand = "Loja Sonido", orders = ORDERS, week = WEEK }: DashboardProps) {
  const [section, setSection] = useState<Section>("overview");
  const revenue = week.reduce((s, d) => s + d.value, 0);
  const paid = orders.filter((o) => o.status === "Pago");
  const ticket = paid.length ? paid.reduce((s, o) => s + o.total, 0) / paid.length : 0;

  return (
    <div className="sn-blk">
      <div className="sn-blk-dash">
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
        <main className="sn-blk-dash-main">
          <PageHeader
            titleAs="h1"
            icon={<Icon name="trend" />}
            title="Vendas da semana"
            pills={
              <Badge tone="success" live>
                Ao vivo
              </Badge>
            }
            description="Receita, pedidos e conversão dos últimos 7 dias."
            actions={
              <Button size="sm" iconStart={<Icon name="plus" size={16} />}>
                Novo pedido
              </Button>
            }
          />
          <section className="sn-blk-stats" aria-label="Indicadores">
            <StatTile
              label="Receita"
              value={formatBrl(revenue)}
              tone="accent"
              icon={<Icon name="coin" />}
              hint="+12% na semana"
            />
            <StatTile label="Pedidos" value={orders.length * 61} tone="info" icon={<Icon name="cart" />} />
            <StatTile label="Ticket médio" value={formatBrl(ticket)} icon={<Icon name="bag" />} />
            <StatTile label="Conversão" value="3,8%" tone="success" icon={<Icon name="bolt" />} hint="meta: 3,5%" />
          </section>
          <div className="sn-blk-split">
            <section className="sn-blk-panel" aria-labelledby="sn-blk-week">
              <h2 className="sn-blk-h" id="sn-blk-week">
                Receita por dia (R$)
              </h2>
              <BarChart label="Receita por dia" data={week} height={180} format={compactBrl} />
            </section>
            <section className="sn-blk-panel" aria-labelledby="sn-blk-trend">
              <h2 className="sn-blk-h" id="sn-blk-trend">
                Tendência
              </h2>
              <p className="sn-blk-dim">Visitas diárias no site</p>
              <Sparkline
                label="Visitas diárias"
                data={[8, 12, 9, 14, 18, 16, 22, 21, 26]}
                width={320}
                height={90}
                area
              />
            </section>
          </div>
          <section className="sn-blk-panel" aria-labelledby="sn-blk-orders">
            <h2 className="sn-blk-h" id="sn-blk-orders">
              Últimos pedidos
            </h2>
            <div className="sn-blk-scroll">
              <DataTable label="Últimos pedidos" columns={COLUMNS} rows={orders} rowKey={(o) => o.id} />
            </div>
          </section>
        </main>
        {/* No celular a navegação lateral some e vira esta barra inferior. */}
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
      </div>
    </div>
  );
}
