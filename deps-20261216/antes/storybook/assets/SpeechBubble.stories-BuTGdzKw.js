import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const FULL =
  "Amanhã faz 27° com sol pela manhã e pancadas de chuva depois das 17h. Leve o guarda-chuva!";
function Demo() {
  const [nValue, setNValue] = useState(0);
  React.useEffect(() => {
    const t = setInterval(() => {
      setNValue((v) => (v >= FULL.length ? v : v + 6));
    }, 140);
    return () => {
      clearInterval(t);
    };
  }, []);
  const done = nValue >= FULL.length;
  return (
    <Stack>
      <SpeechBubble
        speaker="Mika"
        text={FULL.slice(0, nValue) || "…"}
        streaming={!done}
        tail="left"
        accent="var(--sn-color-aqua)"
        footer={
          done ? (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setNValue(0);
              }}
            >
              Repetir
            </Button>
          ) : null
        }
      />
      <Stack direction="row">
        <SpeechBubble text="Ponta à direita" tail="right" />
        <SpeechBubble
          text="Ponta embaixo"
          tail="bottom"
          accent="var(--sn-color-gold)"
        />
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Assistente/SpeechBubble`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Balão de fala do mika: vidro, ponta para qualquer lado, filete superior em gradiente na cor da emoção e streaming em que só o trecho novo aparece em fade, sem o texto pular.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};