import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,cs as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const [value, setValue] = useState("home");
  return (
    <div style={{ paddingTop: "var(--sn-space-7)" }}>
      <Dock
        position="inline"
        value={value}
        onChange={setValue}
        items={[
          { key: "home", label: "Início", icon: <Icon name="home" /> },
          { key: "lib", label: "Biblioteca", icon: <Icon name="grid" /> },
          { key: "fav", label: "Favoritos", icon: <Icon name="heart" />, count: 4 },
          {
            key: "deals",
            label: "Ofertas",
            icon: <Icon name="tag" />,
            count: 12,
            group: true,
          },
          { key: "stats", label: "Estatísticas", icon: <Icon name="chart" /> },
          { key: "prefs", label: "Ajustes", icon: <Icon name="gear" />, group: true },
        ]}
      />
    </div>
  );
}

render(<Demo />);
`,c={title:`Navegação/Dock`,component:n,parameters:{sonido:{code:s},docs:{description:{component:'Dock flutuante de navegação principal: ampliação sob o ponteiro, contadores, rótulo com tecla e atalhos 1–9. `position="fixed"` fica no rodapé e, com o token `--sn-sidebar-w` (largura de uma barra lateral), centraliza no espaço à direita dela; `inline` fica no fluxo, em docs. Nos alvos de 44px do celular os seis itens cabem em 320px.'}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};