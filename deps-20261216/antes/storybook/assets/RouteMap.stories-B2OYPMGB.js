import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ar as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [selected, setSelected] = useState("w");
  return (
    <Stack direction="row" gap="lg" align="center">
      <div style={{ flex: "1 1 280px", minWidth: 0 }}>
      <RouteMap
        live
        me={[18, 38.5]}
        selected={selected}
        onSelectPin={setSelected}
        segments={[
          {
            points: [
              [12, 40],
              [25, 37],
              [33, 42],
            ],
            traffic: "free",
          },
          {
            points: [
              [33, 42],
              [45, 44],
              [55, 42],
            ],
            traffic: "slow",
          },
          {
            points: [
              [55, 42],
              [64, 36],
              [70, 30],
            ],
            traffic: "jam",
          },
          {
            points: [
              [70, 30],
              [80, 24],
              [88, 22],
            ],
            traffic: "free",
          },
        ]}
        pins={[
          { id: "h", at: [12, 40], label: "Casa", kind: "home" },
          { id: "x", at: [60, 39], label: "Acidente", kind: "incident" },
          { id: "w", at: [88, 22], label: "Trabalho", kind: "work" },
        ]}
        height={260}
      />
      </div>
      <Stack gap="md" align="center">
        <TrafficGauge delay={9} eta="32 min" />
        <TrafficGauge delay={1} eta="18 min" label="Volta" />
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Widgets/RouteMap`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Mapa de trajeto (aba Mapa do canto-widget): rota que se desenha, brilho, trechos pelas cores de trânsito (`--sn-traffic-*`), pinos que crescem, "você" com pulso e selo ao vivo. `TrafficGauge` é o medidor de atraso que varre e muda de cor.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};