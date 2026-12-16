import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Vc as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [level, setLevel] = useState(0.2);
  return (
    <Stack gap="lg" style={{ maxWidth: 380 }}>
      <Stack direction="row" gap="xl">
        <BatteryMeter level={level} />
        <BatteryMeter level={0.64} charging />
        <BatteryMeter level={0.9} showValue={false} />
      </Stack>
      <Slider
        label="Nível"
        value={level}
        onChange={setLevel}
        min={0}
        max={1}
        step={0.01}
        format={(v) => Math.round(v * 100) + "%"}
      />
      <ActivityCard
        tone="danger"
        title="Bateria fraca"
        trailing={<BatteryMeter level={level} />}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Dados/BatteryMeter`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Bateria com cor por nível: verde, âmbar abaixo de 50% e vermelho piscando abaixo de `low`. Exposta como `role="meter"`.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};