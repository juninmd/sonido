import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Ft as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const [run, setRun] = useState(0);
  return (
    <Stack gap="md" key={run}>
      <TextReveal as="h2" text="Suas vendas, claras desde o primeiro dia" />
      <TextReveal effect="rise" text="Cada palavra sobe na sua vez." />
      <TextReveal by="char" effect="fade" text="Ou letra por letra." />
      <Stack direction="row">
        <Button variant="secondary" size="sm" onClick={() => setRun(run + 1)}>
          Repetir
        </Button>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Movimento/TextReveal`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Texto que se revela ao entrar na tela, por palavra ou letra. O leitor de tela recebe a frase inteira; com movimento reduzido o texto já aparece pronto.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};