import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,ui as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  return (
    <Stack style={{ maxWidth: 460 }}>
      <ProgressBar value={0.62} label="Conquistas" showValue />
      <ProgressBar value={0.35} label="Meta da semana" showValue tone="accent" />
      <ProgressBar value={0.9} label="Download" tone="aqua" size="sm" />
      <ProgressBar label="Sincronizando" size="sm" />
      <div style={{ position: "relative", maxWidth: 160 }}>
        <Artwork title="Horizonte Vermelho" decorative />
        <ProgressBar value={0.42} label="42% assistido" size="sm" overlay />
      </div>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Dados/ProgressBar`,component:i,parameters:{sonido:{code:s},docs:{description:{component:'Progresso linear. `signature` para conquista, `accent` para metas, `aqua` para transferências. Sem `value` fica indeterminado. `overlay` cola a barra no pé de um elemento posicionado, como a capa de um cartão (use com `size="sm"`).'}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};