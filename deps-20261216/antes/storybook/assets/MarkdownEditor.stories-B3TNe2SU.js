import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{da as t,i as n,k as r,la as i,n as a,uu as o}from"./iframe-Da__G4Hl.js";var s,c,l,u,d;function f(){return(f=e((()=>{n(),r(),s=o(),c=`function Demo() {
  const [text, setText] = useState(
    "## Novidades\\n\\nAgora o pedido sai com **Pix** e _recibo_.\\n\\n- Estoque em tempo real\\n- [Ajuda](https://example.com)",
  );
  return (
    <Stack gap="md">
      <MarkdownEditor label="Descrição do produto" value={text} onChange={setText} />
      <Card>
        <Markdown source={text} />
      </Card>
    </Stack>
  );
}

render(<Demo />);
`,l={title:`Formulários/MarkdownEditor`,component:i,subcomponents:{Markdown:t},parameters:{sonido:{code:c},docs:{description:{component:`Editor de texto formatado em Markdown com barra, Ctrl+B e Ctrl+I e prévia segura (sem HTML cru).`}}}},u={render:()=>(0,s.jsx)(a,{code:c})},d=[`Exemplo`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as Exemplo,d as __namedExportsOrder,l as default};