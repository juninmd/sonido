import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,uu as i,wn as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=i(),s=`function Demo() {
  const gates = ["PORTAO 4", "EMBARQUE", "ATRASADO"];
  const [i, setI] = useState(0);
  return (
    <Stack gap="md" align="start">
      <SplitFlap value={gates[i]} length={8} />
      <Button variant="secondary" size="sm" onClick={() => setI((i + 1) % gates.length)}>
        Próximo aviso
      </Button>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Movimento/SplitFlap`,component:a,parameters:{sonido:{code:s},docs:{description:{component:`Placar de palhetas: cada letra vira quando muda.`}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};