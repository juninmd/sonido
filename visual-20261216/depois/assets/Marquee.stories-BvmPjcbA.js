import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,sa as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const items = ["Pix aprovado", "Pedido enviado", "Estoque reposto", "Cliente novo", "Meta batida"].map(
    (text) => (
      <Card key={text}>
        <Text>{text}</Text>
      </Card>
    ),
  );
  return (
    <Stack gap="lg">
      <Marquee>{items}</Marquee>
      <Marquee direction="up" speed={25} style={{ height: 260 }}>
        {items}
      </Marquee>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Widgets/Marquee`,component:i,parameters:{sonido:{code:s},docs:{description:{component:`Faixa infinita de qualquer conteúdo, horizontal ou vertical, com botão de pausar. Vira lista estática com movimento reduzido.`}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};