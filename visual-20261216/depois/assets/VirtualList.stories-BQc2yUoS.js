import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const itens = Array.from({ length: 100000 }, (_, i) => ({ id: i, nome: "Pedido #" + (i + 1) }));
  return (
    <VirtualList
      label="Pedidos"
      items={itens}
      itemHeight={44}
      height={280}
      getKey={(p) => p.id}
      renderItem={(p, i) => (
        <span style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
          <span>{p.nome}</span>
          <Badge tone={i % 3 === 0 ? "success" : "neutral"}>{i % 3 === 0 ? "pago" : "aberto"}</Badge>
        </span>
      )}
    />
  );
}

render(<Demo />);
`,c={title:`Dados/VirtualList`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Lista virtualizada: só as linhas visíveis vão para o DOM. Leitores de tela recebem a posição no total.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};