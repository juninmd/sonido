import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Ol as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const [live, setLive] = useState(true);
  return (
    <Stack direction="row" gap="lg">
      <LiveBadge live={live} />
      <Stack direction="row" gap="sm" wrap={false}>
        Ana falando
        <Equalizer active={live} color="var(--sn-color-aqua)" />
      </Stack>
      <Stack direction="row" gap="sm" wrap={false}>
        Bruno
        <Equalizer active={live} color="var(--sn-color-accent-2)" />
      </Stack>
      <Switch checked={live} onChange={setLive} label="Transmitindo" />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Feedback/LiveBadge`,component:n,parameters:{sonido:{code:s},docs:{description:{component:"Selo AO VIVO com ponto de tally e `Equalizer`, a onda de fala de 4 barras (treta-aovivo). Corrigido: com reduced-motion as barras ficam visíveis."}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};