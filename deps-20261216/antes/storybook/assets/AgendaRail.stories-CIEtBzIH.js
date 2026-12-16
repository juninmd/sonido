import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,uu as i,yl as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=i(),s=`function Demo() {
  const [now, setNow] = useState(615);
  return (
    <Stack>
      <AgendaRail
        now={now}
        events={[
          { id: "1", start: 540, end: 570, title: "Daily", where: "Meet" },
          { id: "2", start: 600, end: 645, title: "Review do Sonido", where: "Sala 2" },
          { id: "g", start: 645, end: 720, title: "", kind: "free" },
          { id: "3", start: 720, end: 750, title: "Escrever previews", kind: "task" },
          { id: "4", start: 840, end: 900, title: "1:1 com o time", clash: true },
          { id: "5", start: 840, end: 870, title: "Dentista", clash: true },
        ]}
      />
      <Slider
        label="Hora (simulada)"
        value={now}
        onChange={setNow}
        min={480}
        max={960}
        step={5}
        format={hhmm}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Widgets/AgendaRail`,component:a,parameters:{sonido:{code:s},docs:{description:{component:"Linha do dia do canto-widget: reuniões, tarefas com horário e janelas livres num trilho; conflitos em vermelho; a linha do agora com ponto que bate; a reunião em andamento ganha halo e `CountdownRing`. `NowLine` e `CountdownRing` também são exportados."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};