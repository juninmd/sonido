import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,xn as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`const MESES = [
  { label: "Jun", values: [4, 1] },
  { label: "Jul", values: [6, 2] },
  { label: "Ago", values: [3, 0] },
  { label: "Set", values: [8, 3] },
  { label: "Out", values: [5, 1] },
  { label: "Nov", values: [2, 2] },
];
function Demo() {
  return (
    <StackedColumns
      label="Títulos por mês"
      data={MESES}
      series={[
        { label: "Concluídos", tone: "info" },
        { label: "Revisões", tone: "warning" },
      ]}
    />
  );
}

render(<Demo />);`,c={title:`Dados/StackedColumns`,component:a,parameters:{sonido:{code:s},docs:{description:{component:`Colunas empilhadas sem biblioteca: várias séries por categoria, eixo com marcas inteiras, legenda e uma tabela oculta com os mesmos dados para leitores de tela.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};