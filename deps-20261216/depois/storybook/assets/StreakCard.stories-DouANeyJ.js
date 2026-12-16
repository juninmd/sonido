import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,ln as i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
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
`,c={title:`Exibição/StreakCard`,component:i,parameters:{sonido:{code:s},docs:{description:{component:`Sequência de dias cumpridos, com a semana marcada.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};