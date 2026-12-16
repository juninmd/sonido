import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,yr as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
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
`,c={title:`Movimento/ScrollStack`,component:a,parameters:{sonido:{code:s},docs:{description:{component:`Cartões que se empilham conforme a página rola. CSS puro, com os de trás encolhendo onde há animação por rolagem.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};