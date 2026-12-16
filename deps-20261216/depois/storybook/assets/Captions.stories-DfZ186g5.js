import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Sc as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const [offset, setOffset] = useState(0);
  const cues = [
    { start: 0, end: 3.2, text: "Agora a gente entra na casa." },
    { start: 3.2, end: 6.8, text: "A luz da sala estava apagada." },
    { start: 6.8, end: 9.4, text: "Ninguém respondeu." },
  ];
  return (
    <Captions
      cues={cues}
      activeIndex={1}
      offsetMs={offset}
      onOffsetChange={setOffset}
      size="md"
      background={60}
      captionsStyle={{ letterSpacing: "0.01em" }}
    />
  );
}

render(<Demo />);
`,c={title:`Mídia/Captions`,component:n,parameters:{sonido:{code:s},docs:{description:{component:"Faixa de legenda sobre o vídeo: uma fala por vez, com tamanho, cor e opacidade de fundo. Com `onOffsetChange`, adianta ou atrasa em passos de 100 ms."}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};