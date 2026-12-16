import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Kn as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [png, setPng] = useState(null);
  return (
    <Stack gap="sm">
      <SignaturePad label="Assine aqui" onChange={setPng} />
      <Text tone="dim" size="xs">
        {png ? "Assinatura pronta para enviar." : "Ainda sem assinatura."}
      </Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/SignaturePad`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Assinatura com dedo, caneta ou mouse, com desfazer e limpar. Quem não pode desenhar digita o nome.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};