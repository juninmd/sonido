import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,kr as i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  return (
    <SankeyChart
      label="Caminho das visitas"
      links={[
        { from: "Busca", to: "Produto", value: 540 },
        { from: "Anúncios", to: "Produto", value: 310 },
        { from: "Indicação", to: "Produto", value: 150 },
        { from: "Produto", to: "Carrinho", value: 420 },
        { from: "Produto", to: "Saiu", value: 580 },
        { from: "Carrinho", to: "Compra", value: 260 },
        { from: "Carrinho", to: "Desistiu", value: 160 },
      ]}
    />
  );
}

render(<Demo />);
`,c={title:`Dados/SankeyChart`,component:i,parameters:{sonido:{code:s},docs:{description:{component:`Fluxo de um total entre etapas: a espessura de cada faixa é o valor.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};