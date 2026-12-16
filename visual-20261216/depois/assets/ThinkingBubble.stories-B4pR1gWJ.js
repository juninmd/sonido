import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,qs as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const [long, setLong] = useState(false);
  return (
    <Stack direction="row" gap="xl" align="start">
      <ThinkingBubble
        long={long}
        transcript="Qual é a previsão para amanhã em Franca?"
        tool="weather.forecast"
        steps={[
          { id: 1, label: "Entender o pedido", status: "done" },
          { id: 2, label: "Buscar a previsão", status: "active" },
          { id: 3, label: "Responder em voz", status: "pending" },
        ]}
      />
      <Stack>
        <Stack direction="row">
          <BreathingDots />
          <OrbitSpinner />
        </Stack>
        <Switch checked={long} onChange={setLong} label="Demorando (órbita)" />
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Assistente/ThinkingBubble`,component:i,parameters:{sonido:{code:s},docs:{description:{component:'Bolha de "pensando" do mika: vidro com uma mancha em gradiente, `BreathingDots` (ou `OrbitSpinner` quando demora), a fala ouvida, a ferramenta em uso e os passos (pendente, ativo, feito, erro). Os pontos param e continuam visíveis com reduced-motion.'}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};