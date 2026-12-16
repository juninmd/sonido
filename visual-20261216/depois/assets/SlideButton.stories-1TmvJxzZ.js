import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Bn as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [paid, setPaid] = useState(false);
  return (
    <div style={{ maxWidth: 340 }}>
      <Stack gap="sm">
        <SlideButton label="Deslize para pagar" disabled={paid} onConfirm={() => setPaid(true)} />
        <Text tone="dim" size="xs">{paid ? "Pagamento enviado." : "Nada foi cobrado."}</Text>
      </Stack>
    </div>
  );
}

render(<Demo />);
`,c={title:`Ações/SlideButton`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Confirma deslizando até o fim; no teclado, a tecla End.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};