import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Us as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const panel = (title, background) => (
    <div style={{ height: 220, display: "grid", placeItems: "center", background }}>
      <Text weight="strong">{title}</Text>
    </div>
  );
  return (
    <Compare
      beforeLabel="Antes"
      afterLabel="Depois"
      before={panel("Planilha solta", "var(--sn-color-surface)")}
      after={panel("Painel organizado", "var(--sn-color-surface-hover)")}
    />
  );
}

render(<Demo />);
`,c={title:`Mídia/Compare`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Antes e depois com divisor arrastável, por mouse, toque ou setas do teclado.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};