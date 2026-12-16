import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Qc as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  return (
    <Grid min="240px">
    <div
      style={{
        position: "relative",
        height: 260,
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        borderRadius: 16,
        border: "1px solid var(--sn-color-border-soft)",
        background: "var(--sn-color-bg)",
      }}
    >
        <AsciiField />
        <Text weight="strong" style={{ position: "relative" }}>
          Passe o mouse
        </Text>
      </div>
    <div
      style={{
        position: "relative",
        height: 260,
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        borderRadius: 16,
        border: "1px solid var(--sn-color-border-soft)",
        background: "var(--sn-color-bg)",
      }}
    >
        <AsciiField variant="wave" />
        <Text weight="strong" style={{ position: "relative" }}>
          Onda
        </Text>
      </div>
    </Grid>
  );
}

render(<Demo />);
`,c={title:`Superfícies/AsciiField`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Fundo de caracteres em canvas: acende por onde o ponteiro passa ou corre em onda.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};