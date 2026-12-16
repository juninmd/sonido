import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{K as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const days = Array.from({ length: 45 }, (_, i) => ({
    label: "Dia " + (i + 1),
    status: i === 12 ? "down" : i === 30 || i === 31 ? "degraded" : i < 3 ? "nodata" : "ok",
  }));
  return (
    <Stack gap="lg">
      <UptimeBar label="Checkout" days={days} />
      <UptimeBar label="Pix" days={days.map((d) => ({ ...d, status: "ok" }))} />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Feedback/UptimeBar`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Histórico de disponibilidade, um traço por dia, com percentual do período.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};