import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{ha as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [active, setActive] = useState(2);
  const lines = [
    { time: 0, text: "(intro)" },
    { time: 12, text: "I'm giving you a night call" },
    { time: 16, text: "to tell you how I feel" },
    { time: 21, text: "I want to drive you through the night" },
    { time: 26, text: "down the hills" },
  ];
  return (
    <Lyrics
      lines={lines}
      activeIndex={active}
      onSeek={(seconds) => setActive(lines.findIndex((line) => line.time === seconds))}
      source="LRCLIB"
    />
  );
}

render(<Demo />);
`,c={title:`Mídia/Lyrics`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Letra sincronizada: a linha ativa fica centralizada e clicável, e buscar um verso chama `onSeek`. Sem `time` nas linhas, é texto puro, sem sincronia falsa."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};