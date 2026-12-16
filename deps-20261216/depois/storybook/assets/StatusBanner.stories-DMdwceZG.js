import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,pn as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const online = useOnline();
  return (
    <Stack>
      <StatusBanner show={!online} sticky={false} icon={<Icon name="gear" />}>
        Sem conexão. Mostrando os dados salvos.
      </StatusBanner>
      <StatusBanner tone="info" sticky={false} icon={<Icon name="star" />}>
        Modo leitura: a sincronização volta às 22h.
      </StatusBanner>
      <StatusBanner
        tone="danger"
        sticky={false}
        action={
          <Button size="sm" variant="secondary">
            Tentar agora
          </Button>
        }
      >
        A Steam não respondeu.
      </StatusBanner>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Feedback/StatusBanner`,component:a,parameters:{sonido:{code:s},docs:{description:{component:"Faixa de estado do app inteiro (sem conexão, modo leitura, manutenção) acima do conteúdo. O hook `useOnline` diz se o navegador está online."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};