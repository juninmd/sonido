import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,qn as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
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
`,c={title:`Formulários/SignaturePad`,component:a,parameters:{sonido:{code:s},docs:{description:{component:`Assinatura com dedo, caneta ou mouse, com desfazer e limpar. Quem não pode desenhar digita o nome.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};