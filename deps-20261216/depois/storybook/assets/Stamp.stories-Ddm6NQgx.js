import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,yn as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [kValue, setKValue] = useState(0);
  return (
    <Stack direction="row" gap="lg" key={kValue}>
      <Stamp tone="true">Verdadeiro</Stamp>
      <Stamp tone="false">Falso</Stamp>
      <Stamp tone="misleading">Enganoso</Stamp>
      <Stamp tone="imprecise">Impreciso</Stamp>
      <Stamp tone="none">Sem evidência</Stamp>
      <Stamp tone="pending">Checando…</Stamp>
      <Stamp tone="winner">★ Eleito</Stamp>
      <Button
        size="sm"
        variant="ghost"
        onClick={() => {
          setKValue(kValue + 1);
        }}
      >
        Carimbar de novo
      </Button>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Feedback/Stamp`,component:a,parameters:{sonido:{code:s},docs:{description:{component:`Carimbo de veredito (treta-aovivo) que bate ao aparecer, e selo de vencedor com brilho (eleicoes-radar).`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};