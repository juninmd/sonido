import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,eu as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=n(),s=`function Demo() {
  const [last, setLast] = useState("");
  return (
    <Stack gap="sm" align="end" style={{ minHeight: 240 }} justify="end">
      <Text tone="dim" size="xs">{last}</Text>
      <ActionMenu
        label="Criar"
        items={[
          { id: "order", label: "Pedido", hint: "Venda no balcão ou entrega", onSelect: () => setLast("Novo pedido") },
          { id: "product", label: "Produto", hint: "Entra no catálogo", onSelect: () => setLast("Novo produto") },
          { id: "client", label: "Cliente", onSelect: () => setLast("Novo cliente") },
        ]}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Ações/ActionMenu`,component:r,parameters:{sonido:{code:s},docs:{description:{component:`Botão redondo de criar que abre as ações possíveis.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};