import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ul as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [state, setState] = useState("loading");
  const rows = [
    { id: 1, titulo: "Hades", horas: 62 },
    { id: 2, titulo: "Celeste", horas: 18 },
  ];
  return (
    <Stack gap="lg">
      <SubTabs
        label="Estado"
        value={state}
        onChange={setState}
        items={[
          { key: "loading", label: "Carregando" },
          { key: "error", label: "Erro" },
          { key: "empty", label: "Vazio" },
          { key: "ready", label: "Pronto" },
        ]}
      />
      <DataState
        loading={state === "loading"}
        error={state === "error" && "A loja não respondeu. Confira sua conexão."}
        onRetry={() => setState("ready")}
        empty={state === "empty"}
        emptyDescription="Adicione um jogo para ver as horas aqui."
        minHeight="180px"
        id="horas-por-jogo"
        action={
          <Button size="sm" variant="secondary">
            Ver status
          </Button>
        }
      >
        <DataTable
          label="Horas por jogo"
          rows={rows}
          rowKey={(r) => String(r.id)}
          columns={[
            { key: "titulo", label: "Título", render: (r) => r.titulo },
            { key: "horas", label: "Horas", align: "end", render: (r) => r.horas + "h" },
          ]}
        />
      </DataState>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Feedback/DataState`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Os quatro estados de uma região de dados com o mesmo desenho em todo o app: `loading` (esqueleto), `error` (com "Tentar de novo" via `onRetry`), `empty` e pronto. `action` fica junto de "Tentar de novo" no erro e, sem `emptyAction`, no vazio. `DataTable`, `VirtualList`, `BarChart`, `StackedColumns`, `Treemap`, `Sunburst` e `Heatmap` já aceitam `loading`, `error` e `onRetry` e mostram o vazio sozinhos quando não há dados.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};