import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Tt as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  return (
    <Stack gap="md">
      <ThinkingLoader phases={["Pensando", "Buscando na web", "Lendo as fontes", "Escrevendo a resposta"]} interval={1600} />
      <ThinkingLoader done doneLabel="Pensou por 4,2s" />
      <ThinkingLoader variant="plain" size="sm" loop phases={["Procurando", "Comparando", "Resumindo"]} interval={1200} />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Assistente/ThinkingLoader`,component:n,parameters:{sonido:{code:s},docs:{description:{component:"Pílula de espera entre enviar o prompt e o primeiro token: spinner de oito raios e rótulo que passa pelas fases (ou índice controlado), até virar check com o tempo decorrido quando `done`. É um `status` educado para leitores de tela. Para ver fontes e cada passo, use o `ThinkingBubble`."}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};