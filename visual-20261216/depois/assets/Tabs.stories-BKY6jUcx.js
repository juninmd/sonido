import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Jt as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [value, setValue] = useState("lib");
  const [value2, setValue2] = useState("grid");
  return (
    <Stack>
      <Tabs
        label="Seções"
        value={value}
        onChange={setValue}
        items={[
          { key: "lib", label: "Biblioteca", badge: 248 },
          { key: "wish", label: "Desejos", badge: 12 },
          { key: "stats", label: "Estatísticas" },
        ]}
      />
      <Tabs
        label="Visualização"
        variant="pill"
        fullWidth
        value={value2}
        onChange={setValue2}
        items={[
          { key: "grid", label: "Grade" },
          { key: "list", label: "Lista" },
          { key: "table", label: "Tabela" },
        ]}
      />
      <Tabs.Root defaultValue="resumo">
        <Tabs.List label="Pedido">
          <Tabs.Trigger value="resumo">Resumo</Tabs.Trigger>
          <Tabs.Trigger value="itens" badge={3}>
            Itens
          </Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="resumo">Pedido confirmado.</Tabs.Content>
        <Tabs.Content value="itens">Três itens no carrinho.</Tabs.Content>
      </Tabs.Root>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Navegação/Tabs`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Tablist WAI-ARIA com foco itinerante (setas, Home, End). `underline` para seções de página; `pill` para alternar visualização. O consumidor renderiza os painéis com `id="<idPrefix>-panel-<key>"`.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};