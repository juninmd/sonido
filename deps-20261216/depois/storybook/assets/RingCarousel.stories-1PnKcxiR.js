import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Nr as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const items = ["Pedidos", "Estoque", "Clientes", "Caixa", "Metas", "Relatórios", "Equipe"].map((name) => (
    <Card key={name}>
      <Text weight="strong">{name}</Text>
      <Text tone="dim">Resumo do dia</Text>
    </Card>
  ));
  return <RingCarousel label="Áreas da loja" items={items} />;
}

render(<Demo />);
`,c={title:`Mídia/RingCarousel`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Carrossel em anel 3D: arraste, use as setas ou toque num cartão para trazê-lo à frente.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};