import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,uu as i,xs as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=i(),s=`const rows = [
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
    <Stack gap="md">
      <SearchField label="Filtrar jogos" value={t.query} onChange={t.setQuery} />
      <DataTable label="Jogos (receita)" {...t.tableProps} rowName={(r) => r.t} />
      <Stack direction="row" gap="md" align="center" justify="between" wrap>
        <Text size="xs" tone="dim" numeric>
          {t.from}–{t.to} de {t.total} · {t.selected.size} selecionado(s)
        </Text>
        <Pagination page={t.page} pages={t.pages} onChange={t.setPage} />
      </Stack>
    </Stack>
  );
}
function Demo() {
  return (
    <Stack gap="lg">
      <Receita />
      <DataTable
        label="Jogos"
        rows={rows}
        rowKey={(r) => r.id}
        rowProps={(r) => ({ "aria-selected": r.s === "Jogando", className: r.s === "Jogando" ? "is-active" : "" })}
        columns={cols}
      />
      <DataTable label="Sem jogos" rows={[]} rowKey={(r) => r.id} empty="Nenhum jogo no filtro." columns={cols} />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Dados/DataTable`,component:a,parameters:{sonido:{code:s},docs:{description:{component:"Tabela com cabeçalho fixo e ordenação por coluna (asc → desc → nenhuma), anunciada via `aria-sort`. Colunas declaram `render` e opcionalmente `sort`. Com `selected` e `onSelectedChange` ganha a coluna de seleção; `sort`/`onSortChange` deixam a ordenação controlada. A receita `useDataTable` junta filtro de texto sem acento, filtros por campo, ordenação, paginação, seleção e colunas visíveis, e devolve `tableProps` prontas. Tela completa: `npx @juninmd/sonido add data-table-recipe`."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};