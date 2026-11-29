import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { DataTable } from "../index";

const code = `const rows = [
  { id: "1", t: "Hades", h: 62, r: 4.9, s: "Zerado" },
  { id: "2", t: "Celeste", h: 18, r: 4.7, s: "Jogando" },
  { id: "3", t: "Outer Wilds", h: 24, r: 4.8, s: "Zerado" },
  { id: "4", t: "Disco Elysium", h: 41, r: 4.6, s: "Pausado" },
];
const tone = { Zerado: "success", Jogando: "aqua", Pausado: "warning" };
const cols = [
  { key: "t", label: "Título", render: (r) => r.t, sort: (r) => r.t },
  {
    key: "s",
    label: "Status",
    render: (r) => (
      <Badge tone={tone[r.s]} dot>
        {r.s}
      </Badge>
    ),
  },
  {
    key: "h",
    label: "Horas",
    align: "end",
    render: (r) => r.h + "h",
    sort: (r) => r.h,
  },
];
function Receita() {
  const many = Array.from({ length: 23 }, (_, i) => ({ ...rows[i % 4], id: String(i + 1), t: rows[i % 4].t + " " + (i + 1) }));
  const t = useDataTable({ rows: many, columns: cols, rowKey: (r) => r.id, pageSize: 5 });
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <SearchField label="Filtrar jogos" value={t.query} onChange={t.setQuery} />
      <DataTable label="Jogos (receita)" {...t.tableProps} rowName={(r) => r.t} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <span>
          {t.from}–{t.to} de {t.total} · {t.selected.size} selecionado(s)
        </span>
        <Pagination page={t.page} pages={t.pages} onChange={t.setPage} />
      </div>
    </div>
  );
}
function Demo() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <Receita />
      <DataTable
        label="Jogos"
        rows={rows}
        rowKey={(r) => r.id}
        rowProps={(r) => ({ "aria-selected": r.s === "Jogando", className: r.s === "Jogando" ? "is-active" : "" })}
        columns={cols}
      />
      <DataTable label="Sem jogos" rows={[]} rowKey={(r) => r.id} empty="Nenhum jogo no filtro." columns={cols} />
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof DataTable> = {
  title: "Dados/DataTable",
  component: DataTable,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Tabela com cabeçalho fixo e ordenação por coluna (asc → desc → nenhuma), anunciada via \`aria-sort\`. Colunas declaram \`render\` e opcionalmente \`sort\`. Com \`selected\` e \`onSelectedChange\` ganha a coluna de seleção; \`sort\`/\`onSortChange\` deixam a ordenação controlada. A receita \`useDataTable\` junta filtro de texto sem acento, filtros por campo, ordenação, paginação, seleção e colunas visíveis, e devolve \`tableProps\` prontas. Tela completa: \`npx @juninmd/sonido add data-table-recipe\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof DataTable> = { render: () => <LiveExample code={code} /> };
