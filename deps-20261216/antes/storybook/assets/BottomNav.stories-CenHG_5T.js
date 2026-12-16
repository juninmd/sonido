import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Nc as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [page, setPage] = useState("home");
  return (
    <div style={{ maxWidth: 390 }}>
      <BottomNav
        label="Principal"
        value={page}
        onChange={setPage}
        items={[
          { id: "home", label: "Início", icon: "⌂" },
          { id: "orders", label: "Pedidos", icon: "≡", badge: 3 },
          { id: "cash", label: "Caixa", icon: "$" },
          { id: "more", label: "Mais", icon: "⋯" },
        ]}
      />
    </div>
  );
}

render(<Demo />);
`,c={title:`Navegação/BottomNav`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Navegação de rodapé para telas pequenas.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};