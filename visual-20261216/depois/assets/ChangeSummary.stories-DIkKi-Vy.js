import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{dc as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  return (
    <ChangeSummary
      period="Esta semana"
      changes={[
        { label: "Usuários ativos", change: "Subiu 6,1% para 18,2 mil", tone: "good", direction: "up" },
        { label: "Cancelamentos", change: "Desceu para 2,1% de 2,6%", tone: "good", direction: "down" },
        { label: "Chamados de suporte", change: "Subiu 14% para 312", tone: "bad", direction: "up" },
        { label: "Receita recorrente", change: "Estável em R$ 92 mil", tone: "neutral" },
      ]}
    />
  );
}

render(<Demo />);
`,c={title:`Dados/ChangeSummary`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Resumo do que mudou desde a última vez: uma métrica por linha numa lista de descrição, com a mudança em palavras e a seta colorida pelo tom (bom ou ruim para o negócio, não só subiu ou desceu). A seta é decorativa; o texto diz o que aconteceu. Para comparar valores ao longo do tempo, use um gráfico ou tabela.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};