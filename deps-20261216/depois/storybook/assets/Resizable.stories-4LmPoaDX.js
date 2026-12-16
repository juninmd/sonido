import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Lr as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  return (
    <div style={{ height: 220 }}>
      <Resizable direction="horizontal">
        <Resizable.Panel defaultSize={40} minSize={20}>
          <Card surface="solid" padding="sm">
            <Text tone="dim">Lista</Text>
          </Card>
        </Resizable.Panel>
        <Resizable.Handle withHandle />
        <Resizable.Panel defaultSize={60} minSize={30}>
          <Card surface="solid" padding="sm">
            <Text tone="dim">Detalhe</Text>
          </Card>
        </Resizable.Panel>
      </Resizable>
    </div>
  );
}

render(<Demo />);
`,c={title:`Layout/Resizable`,component:n,parameters:{sonido:{code:s},docs:{description:{component:'Painéis lado a lado ou empilhados, com divisória arrastável. A divisória é um `role="separator"` focável: setas movem, Shift dobra o passo, Home e End vão aos limites.'}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};