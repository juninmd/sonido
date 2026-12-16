import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{An as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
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
`,c={title:`Dados/Sparkline`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Minigráfico de linha em SVG com área em degradê e ponto final pulsando.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};