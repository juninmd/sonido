import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Uo as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Painel({ quebrado }) {
  if (quebrado) throw new Error("Falhou ao montar o painel");
  return <Text>Estatísticas carregadas.</Text>;
}

function Demo() {
  const [quebrado, setQuebrado] = useState(true);
  return (
    <Stack>
      <ErrorBoundary
        description="Os outros painéis seguem funcionando."
        onReset={() => setQuebrado(false)}
        onError={() => {}}
      >
        <Painel quebrado={quebrado} />
      </ErrorBoundary>
      <Button variant="secondary" onClick={() => setQuebrado(true)}>
        Quebrar de novo
      </Button>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Feedback/ErrorBoundary`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Prende um erro de render numa região: o resto da tela segue usável e a região oferece "Tentar de novo". Use `resetKeys` para limpar o erro quando a rota ou o filtro mudar.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};