import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,to as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{t(),n(),o=a(),s=`function Demo() {
  return (
    <div
      style={{
        position: "relative",
        height: 260,
        border: "1px solid var(--sn-color-border-soft)",
        borderRadius: 16,
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        background: "var(--sn-color-bg)",
      }}
    >
      <GridBackground />
      <Text weight="strong">Grade fina atrás do conteúdo</Text>
    </div>
  );
}

render(<Demo />);
`,c={title:`Superfícies/GridBackground`,component:i,parameters:{sonido:{code:s},docs:{description:{component:`Fundo de grade fina em linhas de 1px com a cor da borda do tema, desvanecendo nas bordas e derivando devagar. Use dentro de um pai posicionado, atrás de heróis e seções. Com movimento reduzido, a deriva para.`}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=s.replace(`<GridBackground />`,`<GridBackground variant="dots" />`).replace(`Grade fina`,`Pontos`),d={render:()=>(0,o.jsx)(r,{code:u})},f=[`Exemplo`,`Pontos`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={dotsCode} />
}`,...d.parameters?.docs?.source}}}})))()}p();export{l as Exemplo,d as Pontos,f as __namedExportsOrder,c as default};