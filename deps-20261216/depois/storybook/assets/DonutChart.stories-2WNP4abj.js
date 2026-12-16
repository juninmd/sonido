import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,os as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{r(),t(),o=n(),s=`function Demo() {
  return (
    <DonutChart
      label="Ouvintes por dispositivo"
      centerValue="58%"
      centerLabel="no celular"
      data={[
        { label: "Celular", value: 58 },
        { label: "Desktop", value: 27 },
        { label: "TV", value: 9 },
        { label: "Carro", value: 6 },
      ]}
    />
  );
}

render(<Demo />);
`,c={title:`Dados/DonutChart`,component:a,parameters:{sonido:{code:s},docs:{description:{component:"Gráfico de rosca: fatias com respiro, valor e rótulo no centro e legenda com percentuais (formato próprio em `format`)."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u={render:()=>(0,o.jsx)(a,{label:`Dispositivos`,data:[],error:`Não deu para carregar os dispositivos.`,onRetry:()=>{}})},d={render:()=>(0,o.jsx)(a,{label:`Dispositivos`,data:[],loading:!0})},f=[`Exemplo`,`Erro`,`Carregando`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DonutChart label="Dispositivos" data={[]} error="Não deu para carregar os dispositivos." onRetry={() => {}} />
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <DonutChart label="Dispositivos" data={[]} loading />,
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Carregando,u as Erro,l as Exemplo,f as __namedExportsOrder,c as default};