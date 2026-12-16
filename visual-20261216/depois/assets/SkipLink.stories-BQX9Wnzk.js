import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Hn as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  return (
    <Stack gap="md">
      <SkipLink />
      <Text>Use Tab a partir do topo da página para ver o selo aparecer no canto.</Text>
      <Text id="conteudo" tabIndex={-1} tone="dim">
        Conteúdo principal. O salto vem para cá.
      </Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Layout/SkipLink`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Link "Pular para o conteúdo" (WCAG 2.4.1): invisível até receber foco do teclado, quando aparece como selo fixo no canto sem empurrar o layout. O destino padrão é `#conteudo`; dê `tabIndex={-1}` ao elemento com esse id para o foco acompanhar o salto. É a mesma peça que o bloco AppShell usa.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};