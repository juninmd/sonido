import {
  Badge,
  Button,
  type Column,
  DataState,
  DataTable,
  FilterChips,
  formatCount,
  Menu,
  Pagination,
  SearchField,
  Select,
  useDataTable,
  useSonido,
} from "@juninmd/sonido";
import { useState } from "react";
import "./blocks.css";

/** Uma linha da tabela: um componente da biblioteca. */
export interface ComponentRow {
  name: string;
  category: string;
  status: "estavel" | "beta" | "novo";
  /** Tamanho em kB (gzip). */
  size: number;
  /** Downloads por semana. */
  downloads: number;
  updated: Date;
}

export interface DataTableRecipeProps {
  rows?: ComponentRow[];
  /** Estado da carga da tabela. */
  status?: "ready" | "loading" | "error";
  /** Chamado em "Tentar de novo" quando a carga falha. */
  onRetry?: () => void;
  /** Chamado com as linhas selecionadas pela ação em massa. */
  onExport?: (rows: ComponentRow[]) => void;
}

const STATUS = {
  estavel: { label: "Estável", tone: "success" },
  beta: { label: "Beta", tone: "warning" },
  novo: { label: "Novo", tone: "accent" },
} as const;

// Dados de exemplo. Troque pelos seus.
const NAMES: [string, string, ComponentRow["status"]][] = [
  ["Button", "Ações", "estavel"],
  ["Menu", "Ações", "estavel"],
  ["Dock", "Ações", "beta"],
  ["TextField", "Formulário", "estavel"],
  ["Combobox", "Formulário", "novo"],
  ["DatePicker", "Formulário", "novo"],
  ["MaskedField", "Formulário", "novo"],
  ["Form", "Formulário", "novo"],
  ["DataTable", "Dados", "estavel"],
  ["AreaChart", "Dados", "novo"],
  ["DonutChart", "Dados", "novo"],
  ["Heatmap", "Dados", "beta"],
  ["Toast", "Feedback", "estavel"],
  ["ProgressBar", "Feedback", "estavel"],
  ["Skeleton", "Feedback", "estavel"],
  ["Tabs", "Navegação", "estavel"],
  ["Sidebar", "Navegação", "novo"],
  ["CommandPalette", "Navegação", "estavel"],
  ["Pagination", "Navegação", "estavel"],
  ["Dialog", "Sobreposição", "estavel"],
  ["Drawer", "Sobreposição", "novo"],
  ["Popover", "Sobreposição", "beta"],
];
const ROWS: ComponentRow[] = NAMES.map(([name, category, status], i) => ({
  name,
  category,
  status,
  size: Math.round((1.2 + ((i * 37) % 90) / 10) * 10) / 10,
  downloads: 300 + ((i * 7919) % 9700),
  updated: new Date(2026, 10, 28 - ((i * 5) % 40)),
}));

const day = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" });

const COLUMNS: Column<ComponentRow>[] = [
  {
    key: "name",
    label: "Componente",
    render: (r) => <code className="sn-blk-mono">{r.name}</code>,
    sort: (r) => r.name,
  },
  { key: "category", label: "Categoria", render: (r) => r.category, sort: (r) => r.category },
  {
    key: "status",
    label: "Status",
    render: (r) => (
      <Badge tone={STATUS[r.status].tone} dot>
        {STATUS[r.status].label}
      </Badge>
    ),
    sort: (r) => r.status,
  },
  {
    key: "size",
    label: "Tamanho",
    align: "end",
    render: (r) => `${r.size.toLocaleString("pt-BR")} kB`,
    sort: (r) => r.size,
  },
  {
    key: "downloads",
    label: "Downloads/sem",
    align: "end",
    render: (r) => formatCount(r.downloads),
    sort: (r) => r.downloads,
  },
  { key: "updated", label: "Atualizado", align: "end", render: (r) => day.format(r.updated), sort: (r) => +r.updated },
];

/**
 * Receita de tabela de dados feita só com peças do Sonido: busca, filtro por status, ordenação,
 * seleção com ação em massa, colunas visíveis e paginação.
 */
export function DataTableRecipe({
  rows = ROWS,
  status: loadStatus = "ready",
  onRetry,
  onExport,
}: DataTableRecipeProps) {
  const { messages } = useSonido();
  const [status, setStatus] = useState<ComponentRow["status"] | null>(null);
  const t = useDataTable({
    rows,
    columns: COLUMNS,
    rowKey: (r) => r.name,
    searchText: (r) => `${r.name} ${r.category}`,
    pageSize: 8,
    initialSort: { key: "downloads", dir: "descending" },
  });

  return (
    <section className="sn-blk sn-blk-table" aria-labelledby="sn-blk-table-h">
      <h2 id="sn-blk-table-h" className="sn-blk-h">
        Componentes
      </h2>
      <div className="sn-blk-row">
        <SearchField label="Filtrar componentes" value={t.query} onChange={t.setQuery} placeholder={messages.filter} />
        <FilterChips
          label="Status"
          allLabel={messages.all}
          value={status}
          onChange={(v) => {
            setStatus(v);
            t.setFilter("status", v ? (r) => r.status === v : null);
          }}
          chips={(Object.keys(STATUS) as ComponentRow["status"][]).map((k) => ({
            key: k,
            label: STATUS[k].label,
            count: rows.filter((r) => r.status === k).length,
          }))}
        />
        <Menu
          trigger={messages.columns}
          triggerLabel={messages.columns}
          align="end"
          items={COLUMNS.filter((c) => c.key !== "name").map((c) => ({
            key: c.key,
            label: `${t.hidden.has(c.key) ? "○" : "✓"} ${String(c.label)}`,
            onSelect: () => t.toggleColumn(c.key),
          }))}
        />
      </div>
      {t.selected.size > 0 && (
        <div className="sn-blk-row sn-blk-bulk" role="status">
          <strong>{messages.rowsSelected(t.selected.size)}</strong>
          <div className="sn-blk-row">
            <Button size="sm" variant="secondary" onClick={() => onExport?.(t.selectedRows)}>
              Exportar
            </Button>
            <Button size="sm" variant="ghost" onClick={() => t.setSelected(new Set())}>
              {messages.clearSelection}
            </Button>
          </div>
        </div>
      )}
      {loadStatus !== "ready" ? (
        <DataState
          loading={loadStatus === "loading"}
          error={loadStatus === "error" && "Não foi possível carregar os componentes. Tente novamente."}
          onRetry={onRetry}
          skeletonRows={5}
        />
      ) : (
        <DataTable
          label="Componentes do Sonido"
          {...t.tableProps}
          rowName={(r) => r.name}
          empty={
            rows.length === 0 ? (
              <span>Nenhum componente cadastrado.</span>
            ) : (
              <span>
                {t.query ? `Nada com “${t.query}”.` : "Nenhum componente com este filtro."}{" "}
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    t.setQuery("");
                    setStatus(null);
                    t.setFilter("status", null);
                  }}
                >
                  {messages.clear}
                </Button>
              </span>
            )
          }
        />
      )}
      <div className="sn-blk-row">
        <span className="sn-blk-dim">{messages.showingRange(t.from, t.to, t.total)}</span>
        <div className="sn-blk-row">
          <Select
            label={messages.rowsPerPage}
            compact
            value={String(t.pageSize)}
            onChange={(v) => t.setPageSize(Number(v))}
            options={[5, 8, 15, 30].map((n) => ({ value: String(n), label: String(n) }))}
          />
          {t.pages > 1 && <Pagination page={t.page} pages={t.pages} onChange={t.setPage} />}
        </div>
      </div>
    </section>
  );
}
