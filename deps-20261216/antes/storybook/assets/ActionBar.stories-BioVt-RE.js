import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,iu as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),r(),o=a(),s=`function Demo() {
  const orders = ["Pedido #1040", "Pedido #1041", "Pedido #1042"];
  const [selected, setSelected] = useState([orders[0], orders[1]]);
  return (
    <Stack gap="md">
      {orders.map((order) => (
        <Checkbox
          key={order}
          label={order}
          checked={selected.includes(order)}
          onChange={() =>
            setSelected(selected.includes(order) ? selected.filter((o) => o !== order) : [...selected, order])
          }
        />
      ))}
      <ActionBar count={selected.length} onClear={() => setSelected([])}>
        <Button size="sm">Marcar como enviado</Button>
        <Button size="sm" variant="secondary">Exportar</Button>
      </ActionBar>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Ações/ActionBar`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Barra flutuante de ações em lote, presa ao pé da área enquanto há seleção.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};