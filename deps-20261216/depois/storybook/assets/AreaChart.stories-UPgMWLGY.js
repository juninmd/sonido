import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,el as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{i(),t(),o=n(),s=`function Demo() {
  const dias = Array.from({ length: 30 }, (_, i) => i + 1 + " nov");
  const ouvintes = dias.map((_, i) => Math.round(4200 + i * 95 + Math.sin(i / 2.2) * 600));
  const novos = dias.map((_, i) => Math.round(900 + i * 30 + Math.cos(i / 3) * 220));
  return (
    <AreaChart
      label="Ouvintes por dia em novembro"
      labels={dias}
      series={[
        { name: "Ouvintes", values: ouvintes, tone: "accent" },
        { name: "Novos", values: novos, tone: "aqua" },
      ]}
      format={(n) => n.toLocaleString("pt-BR")}
    />
  );
}

render(<Demo />);
`,c={title:`Dados/AreaChart`,component:r,parameters:{sonido:{code:s},docs:{description:{component:'Gráfico de área (ou `variant="line"`) com várias séries: grade, eixo com teto redondo, ponto final destacado e tooltip que segue o ponteiro com todas as séries. Cores vêm do tema (`tone` por série). Tem tabela oculta para leitores de tela.'}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u={render:()=>(0,o.jsx)(r,{label:`Ouvintes por dia`,labels:[],series:[],error:`Não deu para carregar os ouvintes. A conexão caiu às 14h32.`,onRetry:()=>{}})},d={render:()=>(0,o.jsx)(r,{label:`Ouvintes por dia`,labels:[],series:[],loading:!0})},f={render:()=>(0,o.jsx)(r,{label:`Ouvintes por dia`,labels:[],series:[],emptyTitle:`Nenhum ouvinte ainda`})},p=[`Exemplo`,`Erro`,`Carregando`,`Vazio`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <AreaChart
      label="Ouvintes por dia"
      labels={[]}
      series={[]}
      error="Não deu para carregar os ouvintes. A conexão caiu às 14h32."
      onRetry={() => {}}
    />
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <AreaChart label="Ouvintes por dia" labels={[]} series={[]} loading />,
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <AreaChart label="Ouvintes por dia" labels={[]} series={[]} emptyTitle="Nenhum ouvinte ainda" />,
}`,...f.parameters?.docs?.source}}}})))()}m();export{d as Carregando,u as Erro,l as Exemplo,f as Vazio,p as __namedExportsOrder,c as default};