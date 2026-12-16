import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Nl as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [state, setState] = useState("tocando");
  return (
    <Stack style={{ maxWidth: 400 }}>
      <CallCard
        name="Daniel Brooks"
        subtitle="Celular"
        onAccept={() => setState("atendida")}
        onDecline={() => setState("recusada")}
      />
      <CallCard variant="joined" name="Ethan Cole" onAccept={() => setState("vídeo aberto")} />
      <Text as="p" tone="dim">Chamada: {state}</Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Widgets/CallCard`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Chamada recebida com recusar (`Button` danger) e atender (`Button` primary), ou o aviso `joined` de que alguém entrou na call."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};