import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,jn as i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const d = [4, 6, 5, 8, 7, 10, 9, 13, 12, 15];
  return (
    <Stack direction="row" gap="xl">
      <Sparkline data={d} label="Tendência" />
      <Sparkline data={d.slice().reverse()} tone="danger" label="Queda" />
      <Sparkline data={[3, 3, 5, 4, 6, 6, 7]} tone="aqua" area={false} label="Uso" />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Dados/Sparkline`,component:i,parameters:{sonido:{code:s},docs:{description:{component:`Minigráfico de linha em SVG com área em degradê e ponto final pulsando.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};