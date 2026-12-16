import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,z as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  return (
    <Stack gap="md">
      <VisuallyHidden as="a" focusable href="#conteudo">
        Pular para o conteúdo
      </VisuallyHidden>
      <Button variant="ghost">
        <Icon name="plus" />
        <VisuallyHidden>Adicionar à lista</VisuallyHidden>
      </Button>
      <Text id="conteudo" tabIndex={-1} tone="dim">
        Conteúdo principal. Use Tab a partir do topo para ver o link de pular.
      </Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Layout/VisuallyHidden`,component:a,parameters:{sonido:{code:s},docs:{description:{component:'Texto só para leitor de tela: fica na árvore de acessibilidade e some da tela. Use para dar nome a um botão só com ícone ou para o link "Pular para o conteúdo". Com `focusable`, o elemento aparece quando recebe foco do teclado.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};