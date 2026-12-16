import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Wr as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [open, setOpen] = useState(true);
  const [lValue, setLValue] = useState("nada ainda");
  const it = (k, lb, i, t, a) => ({
    key: k,
    label: lb,
    icon: <Icon name={i} />,
    tone: t,
    active: a,
    onSelect: () => {
      setLValue(lb);
    },
  });
  return (
    <Stack gap="lg" align="center">
      <Text tone="dim" size="xs">
        {"Clique no orbe. Escolhido: "}
        <b>{lValue}</b>
      </Text>
      <RadialMenu
        open={open}
        onClose={() => {
          setOpen(false);
        }}
        radius={110}
        hub={
          <PresenceOrb
            state="idle"
            showLabel={false}
            size={52}
            onClick={() => {
              setOpen(!open);
            }}
          />
        }
        items={[
          it("chat", "Conversar", "mail", "info"),
          it("mic", "Microfone", "play", "success", true),
          it("fav", "Favoritos", "heart", "danger"),
          it("search", "Buscar", "search", "aqua"),
          it("stats", "Uso", "chart", "gold"),
          it("prefs", "Ajustes", "gear", "violet"),
        ]}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Assistente/RadialMenu`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Menu radial do mika (NeuralWheel): nós de vidro em círculo, linhas finas até o centro, entrada em mola girando e rótulo no hover/foco. Setas giram o foco, Enter escolhe, Esc ou clique fora fecha.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};