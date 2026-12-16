import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,uu as i,xl as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=i(),s=`function Demo() {
  const [log, setLog] = useState("rodando");
  return (
    <Stack style={{ maxWidth: 400 }}>
      <TimerCard duration={10} onDone={() => setLog("acabou!")} onStop={() => setLog("parado")} />
      <TimerCard duration={25 * 60} label="Foco" tone="accent" autoStart={false} />
      <TimerCard label="Gravando tela" startAt={51} onStop={() => {}} />
      <TimerCard wave startAt={89} onStop={() => {}} />
      <TimerCard wave label="Nota de voz" tone="aqua" />
      <Text as="p" tone="dim">Primeiro timer: {log}</Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Widgets/TimerCard`,component:a,parameters:{sonido:{code:s},docs:{description:{component:"Timer, pomodoro, cronômetro ou gravação no mesmo card. Com `duration` conta para trás; sem ela conta o tempo decorrido. `wave` troca o rótulo por uma onda de áudio ao vivo (passe uma função para ler o nível do microfone). Substitui `IslandTimer` e `IslandRecording`."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};