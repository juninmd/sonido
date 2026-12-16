import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ll as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [dnd, setDnd] = useState(true);
  return (
    <Stack style={{ maxWidth: 420 }}>
      <ActivityCard
        tone="success"
        leading={<ActivityIcon><Icon name="user" /></ActivityIcon>}
        title="Onix prata, BRA2E19"
        subtitle="Motorista chegando"
        trailing={<span className="sn-activity__value">3 min</span>}
      />
      <ActivityCard
        tone="violet"
        leading={<ActivityIcon><Icon name="moon" /></ActivityIcon>}
        title="Não perturbe"
        trailing={<Switch checked={dnd} onChange={setDnd} label={dnd ? "Ligado" : "Desligado"} />}
      />
      <ActivityCard
        tone="aqua"
        leading={<ActivityIcon><Icon name="chart" /></ActivityIcon>}
        title="Progresso da sprint"
        subtitle="Review de design"
        trailing={<ProgressRing value={0.75} size={48} thickness={5} label="Sprint 75%" />}
      />
      <ActivityCard
        tone="danger"
        leading={<ActivityIcon><Icon name="heart" /></ActivityIcon>}
        title="Bateria fraca"
        trailing={<BatteryMeter level={0.2} />}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Widgets/ActivityCard`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Base dos cards de atividade (o que antes era a família Island). Mostra algo em andamento com a superfície, a borda e o raio do `Card`, e segue o tema. O `tone` pinta o `ActivityIcon` e os valores (`sn-activity__value`). Use `size="expanded"` para ter corpo e `live` para anunciar mudanças. Prontos: `CallCard`, `PlayerCard`, `TimerCard` e `DirectionsCard`.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};