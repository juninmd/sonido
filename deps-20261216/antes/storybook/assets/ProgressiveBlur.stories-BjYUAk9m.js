import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,oi as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  return (
    <div style={{ position: "relative", height: 240, overflow: "hidden" }}>
      <Stack gap="sm">
        {Array.from({ length: 10 }, (_, i) => (
          <Text key={i}>Linha {i + 1}: o conteúdo continua por baixo da barra.</Text>
        ))}
      </Stack>
      <ProgressiveBlur size={110} />
    </div>
  );
}

render(<Demo />);
`,c={title:`Superfícies/ProgressiveBlur`,component:i,parameters:{sonido:{code:s},docs:{description:{component:`Desfoque que cresce até a borda, sem corte duro.`}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};