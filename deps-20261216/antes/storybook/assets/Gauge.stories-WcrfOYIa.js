import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,lo as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const [value, setValue] = useState(72);
  const zones = [
    { from: 70, tone: "warning" },
    { from: 90, tone: "danger" },
  ];
  return (
    <Stack gap="md">
      <Stack direction="row">
        <Gauge label="Disco usado" value={value} zones={zones} format={(n) => n + "%"} />
        <Gauge label="Nota da loja" value={4.7} max={5} tone="success" />
      </Stack>
      <Slider label="Uso" value={value} onChange={setValue} />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Dados/Gauge`,component:r,parameters:{sonido:{code:s},docs:{description:{component:`Medidor em meia-lua com faixas de cor para uso, cota ou pontuação.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};