import {
  Avatar,
  Badge,
  Button,
  type Column,
  DataState,
  DataTable,
  EmptyState,
  FilterChips,
  formatBrl,
  PageHeader,
  Pagination,
  SearchField,
} from "@juninmd/sonido";
import { useMemo, useState } from "react";
import { Icon } from "./icons";
import "./blocks.css";

type Plan = "Grátis" | "Pro" | "Empresa";

/** Um cliente da lista. */
export interface Customer {
  id: string;
  name: string;
  email: string;
  plan: Plan;
  spent: number;
  active: boolean;
}

export interface CustomersProps {
  customers?: Customer[];
  /** Linhas por página. */
  pageSize?: number;
  onAdd?: () => void;
  /** Estado da carga da lista. */
  status?: "ready" | "loading" | "error";
  /** Chamado em "Tentar de novo" quando a carga falha. */
  onRetry?: () => void;
}

const NAMES = ["Ana Souza", "Bruno Lima", "Carla Dias", "Diego Alves", "Elisa Rocha", "Fábio Nunes", "Gabi Torres"];
const MORE = ["Heitor Melo", "Iara Costa", "João Pires", "Kátia Reis", "Lucas Brito", "Marina Sá", "Nina Prado"];
const PLANS: Plan[] = ["Pro", "Grátis", "Empresa", "Pro", "Grátis", "Pro", "Empresa"];
const CUSTOMERS: Customer[] = [...NAMES, ...MORE].map((name, i) => ({
  id: String(i + 1),
  name,
  email: `${name.split(" ")[0].toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")}@exemplo.com`,
  plan: PLANS[i % PLANS.length],
  spent: [1290, 0, 8400, 349.9, 0, 799, 15200][i % 7] + i * 10,
  active: i % 5 !== 3,
}));

const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const TONE = { Grátis: "neutral", Pro: "violet", Empresa: "gold" } as const;

const COLUMNS: Column<Customer>[] = [
  {
    key: "name",
    label: "Cliente",
    sort: (c) => c.name,
    render: (c) => (
      <span className="sn-blk-person">
        <Avatar name={c.name} size={32} status={c.active ? "online" : "offline"} />
        <span>
          <strong title={c.name}>{c.name}</strong>
          <span className="sn-blk-dim" title={c.email}>
            {c.email}
          </span>
        </span>
      </span>
    ),
  },
  {
    key: "plan",
    label: "Plano",
    render: (c) => (
      <span className="sn-blk-nowrap">
        <Badge tone={TONE[c.plan]}>{c.plan}</Badge>
      </span>
    ),
    sort: (c) => c.plan,
  },
  {
    key: "spent",
    label: "Gasto",
    align: "end",
    render: (c) => <span className="sn-blk-num sn-blk-nowrap">{formatBrl(c.spent)}</span>,
    sort: (c) => c.spent,
  },
];

/** Lista de clientes: busca sem acento, filtro por plano, ordenação, paginação e estado vazio. */
export function Customers({ customers = CUSTOMERS, pageSize = 6, onAdd, status = "ready", onRetry }: CustomersProps) {
  const [query, setQuery] = useState("");
  const [plan, setPlan] = useState<Plan | null>(null);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = fold(query.trim());
    return customers.filter((c) => (!plan || c.plan === plan) && (!q || fold(`${c.name} ${c.email}`).includes(q)));
  }, [customers, query, plan]);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages);
  const rows = filtered.slice((current - 1) * pageSize, current * pageSize);
  const count = (p: Plan) => customers.filter((c) => c.plan === p).length;

  return (
    <div className="sn-blk">
      <div className="sn-blk-page">
        <PageHeader
          variant="plain"
          titleAs="h1"
          title="Clientes"
          description={`${customers.length} clientes, ${customers.filter((c) => c.active).length} ativos.`}
          actions={
            <Button size="sm" iconStart={<Icon name="plus" size={16} />} onClick={onAdd}>
              Novo cliente
            </Button>
          }
        />
        <div className="sn-blk-toolbar">
          <SearchField
            label="Buscar clientes"
            placeholder="Buscar por nome ou e-mail"
            value={query}
            onChange={(v) => {
              setQuery(v);
              setPage(1);
            }}
          />
          <FilterChips
            label="Plano"
            allLabel="Todos"
            allCount={customers.length}
            value={plan}
            onChange={(v) => {
              setPlan(v);
              setPage(1);
            }}
            chips={(["Grátis", "Pro", "Empresa"] as const).map((p) => ({ key: p, label: p, count: count(p) }))}
          />
        </div>
        {status !== "ready" ? (
          <DataState
            loading={status === "loading"}
            error={status === "error" && "A lista de clientes não carregou. Confira a conexão e tente de novo."}
            onRetry={onRetry}
            skeletonRows={6}
          />
        ) : customers.length === 0 ? (
          <EmptyState
            titleAs="h2"
            icon={<Icon name="users" size={28} />}
            title="Nenhum cliente cadastrado"
            description="Quando você adicionar o primeiro cliente, ele aparece aqui."
            action={
              onAdd && (
                <Button size="sm" iconStart={<Icon name="plus" size={16} />} onClick={onAdd}>
                  Novo cliente
                </Button>
              )
            }
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            titleAs="h2"
            icon={<Icon name="users" size={28} />}
            title="Nenhum cliente encontrado"
            description="Tente outro nome ou limpe os filtros."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setQuery("");
                  setPlan(null);
                }}
              >
                Limpar filtros
              </Button>
            }
          />
        ) : (
          <>
            <DataTable
              label="Clientes"
              className="sn-blk-clients-table"
              columns={COLUMNS}
              rows={rows}
              rowKey={(c) => c.id}
            />
            <div className="sn-blk-row">
              <p className="sn-blk-dim" aria-live="polite">
                {`${(current - 1) * pageSize + 1}–${(current - 1) * pageSize + rows.length} de ${filtered.length}`}
              </p>
              {pages > 1 && <Pagination page={current} pages={pages} onChange={setPage} />}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
