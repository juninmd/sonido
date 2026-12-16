import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{cn as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  return (
    <div style={{ maxWidth: 360 }}>
      <StreakCard
        title="Caixa fechado no prazo"
        streak={12}
        days={["seg", "ter", "qua", "qui", "sex", "sáb", "dom"].map((label, i) => ({ label, done: i < 5 }))}
      />
    </div>
  );
}

render(<Demo />);
`,c={title:`Exibição/StreakCard`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Sequência de dias cumpridos, com a semana marcada.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};