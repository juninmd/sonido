import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Tn as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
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
`,c={title:`Movimento/SplitFlap`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Placar de palhetas: cada letra vira quando muda.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};