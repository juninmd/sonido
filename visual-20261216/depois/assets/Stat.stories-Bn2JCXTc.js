import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gn as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  return (
    <Grid min="200px" gap="md">
      <Stat
        label="Horas no mês"
        value={86}
        delta={0.12}
        deltaLabel="vs. mês passado"
        trend={[3, 5, 4, 6, 8, 7, 9, 12]}
      />
      <Stat
        label="Gasto"
        value={342.9}
        format={(n) => "R$ " + n.toFixed(2).replace(".", ",")}
        delta={-0.08}
        trend={[9, 8, 8, 6, 7, 5, 4, 4]}
      />
      <Stat label="Conquistas" value={1284} delta={0.03} icon={<Icon name="star" />} />
    </Grid>
  );
}

render(<Demo />);
`,c={title:`Dados/Stat`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`KPI: rótulo, número que conta (CountUp), variação colorida e minigráfico opcional (franca-segura/faxina).`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};