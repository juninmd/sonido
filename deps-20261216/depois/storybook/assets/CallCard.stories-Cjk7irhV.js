import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Pl as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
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
`,c={title:`Widgets/CallCard`,component:n,parameters:{sonido:{code:s},docs:{description:{component:"Chamada recebida com recusar (`Button` danger) e atender (`Button` primary), ou o aviso `joined` de que alguém entrou na call."}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};