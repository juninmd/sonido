import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,eo as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{i(),t(),o=n(),s=`function Demo() {
  return (
    <GroupedBarChart
      label="Horas tocadas por dia"
      labels={["seg", "ter", "qua", "qui", "sex", "sáb", "dom"]}
      series={[
        { name: "Esta semana", values: [3.1, 3.6, 3.4, 4.2, 5.1, 6.8, 6.2], tone: "violet" },
        { name: "Semana passada", values: [2.8, 3.2, 3.5, 3.6, 4.4, 5.9, 5.5], tone: "gold" },
      ]}
      format={(n) => n.toLocaleString("pt-BR") + " mil"}
    />
  );
}

render(<Demo />);
`,c={title:`Dados/GroupedBarChart`,component:r,parameters:{sonido:{code:s},docs:{description:{component:`Colunas agrupadas para comparar séries por categoria (esta semana × a passada). Dica em cada coluna e tabela oculta.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u={render:()=>(0,o.jsx)(r,{label:`Vendas`,labels:[],series:[],error:`Não deu para carregar as vendas.`,onRetry:()=>{}})},d={render:()=>(0,o.jsx)(r,{label:`Vendas`,labels:[],series:[],loading:!0})},f=[`Exemplo`,`Erro`,`Carregando`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <GroupedBarChart
      label="Vendas"
      labels={[]}
      series={[]}
      error="Não deu para carregar as vendas."
      onRetry={() => {}}
    />
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <GroupedBarChart label="Vendas" labels={[]} series={[]} loading />,
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Carregando,u as Erro,l as Exemplo,f as __namedExportsOrder,c as default};