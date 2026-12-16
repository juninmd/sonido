import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Pt as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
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
`,c={title:`Movimento/TextReveal`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Texto que se revela ao entrar na tela, por palavra ou letra. O leitor de tela recebe a frase inteira; com movimento reduzido o texto já aparece pronto.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};