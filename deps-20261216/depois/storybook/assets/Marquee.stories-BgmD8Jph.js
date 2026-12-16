import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,ca as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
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
`,c={title:`Widgets/Marquee`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Faixa infinita de qualquer conteúdo, horizontal ou vertical, com botão de pausar. Vira lista estática com movimento reduzido.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};