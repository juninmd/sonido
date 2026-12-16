import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,si as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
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
`,c={title:`Superfícies/ProgressiveBlur`,component:a,parameters:{sonido:{code:s},docs:{description:{component:`Desfoque que cresce até a borda, sem corte duro.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};