import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,ec as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=n(),s=`function Demo() {
  const [hidden, setHidden] = useState(new Set());
  const columns = [
    { key: "name", label: "Nome", render: (r) => r.name, sort: (r) => r.name },
    { key: "city", label: "Cidade", render: (r) => r.city },
    { key: "total", label: "Total", align: "end", render: (r) => formatBrl(r.total) },
  ];
  const rows = [
    { name: "Ana", city: "Recife", total: 289.9 },
    { name: "Bruno", city: "Curitiba", total: 74.5 },
  ];
  return (
    <Stack gap="sm">
      <Stack direction="row">
        <ColumnToggle columns={columns} hiddenColumns={hidden} onChange={setHidden} />
      </Stack>
      <DataTable label="Clientes" columns={columns} hiddenColumns={hidden} rows={rows} rowKey={(r) => r.name} />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Dados/ColumnToggle`,component:r,parameters:{sonido:{code:s},docs:{description:{component:`Botão Colunas para escolher o que a DataTable mostra; a última coluna visível não pode ser escondida.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};