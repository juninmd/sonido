import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,mi as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`const ST = [
  "idle",
  "listening",
  "thinking",
  "speaking",
  "confirming",
  "error",
  "offline",
  "muted",
];
function Demo() {
  const t0 = performance.now();
  const lvl = () => {
    const t = (performance.now() - t0) / 1000;
    return Math.abs(Math.sin(t * 5) * Math.sin(t * 1.7));
  };
  const [state, setState] = useState("speaking");
  return (
    <Stack>
      <Stack direction="row" gap="xl">
        {ST.map((x) => (
          <PresenceOrb
            key={x}
            state={x}
            level={lvl}
            showLabel={false}
            onClick={() => {
              setState(x);
            }}
          />
        ))}
      </Stack>
      <PresenceOrb state={state} level={lvl} size={56} />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Assistente/PresenceOrb`,component:r,parameters:{sonido:{code:s},docs:{description:{component:"O orbe de presença do mika: um único indicador para o estado do assistente. Ouvindo = anel que cresce com o nível do microfone; pensando = arco girando; falando = barras pela voz; confirmando/erro = anel que respira; offline = tracejado; mudo = ícone. `level` pode ser uma função lida a cada quadro: vai direto para `--lvl`, sem re-render."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};