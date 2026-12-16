import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,ut as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const [bold, setBold] = useState(true);
  const [mute, setMute] = useState(false);
  return (
    <Stack direction="row">
      <Toggle pressed={bold} onPressedChange={setBold} aria-label="Negrito">
        <b>B</b>
      </Toggle>
      <Toggle pressed={mute} onPressedChange={setMute} variant="outline">
        {mute ? "Som desligado" : "Som ligado"}
      </Toggle>
      <Toggle defaultPressed size="sm">Sem estado externo</Toggle>
      <Toggle disabled>Indisponível</Toggle>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Ações/Toggle`,component:i,parameters:{sonido:{code:s},docs:{description:{component:"Botão de duas posições que mantém o estado ligado (`aria-pressed`). Use para ligar ou desligar uma opção isolada; para um conjunto de opções, use `ToggleGroup`."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};