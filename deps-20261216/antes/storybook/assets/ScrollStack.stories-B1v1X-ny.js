import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,uu as i,vr as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=i(),s=`function Demo() {
  const items = ["Cadastre os produtos", "Receba pedidos", "Cobre por Pix", "Acompanhe o caixa"].map((title) => (
    <Stack key={title} gap="xs" style={{ minHeight: 140 }}>
      <Text weight="strong" size="lg">
        {title}
      </Text>
      <Text tone="dim">Role para ver o próximo passo subir.</Text>
    </Stack>
  ));
  return <ScrollStack items={items} />;
}

render(<Demo />);
`,c={title:`Movimento/ScrollStack`,component:a,parameters:{sonido:{code:s},docs:{description:{component:`Cartões que se empilham conforme a página rola. CSS puro, com os de trás encolhendo onde há animação por rolagem.`}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};