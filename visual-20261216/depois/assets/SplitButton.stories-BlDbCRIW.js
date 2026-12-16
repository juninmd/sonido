import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{En as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [last, setLast] = useState("nada ainda");
  return (
    <Stack gap="sm" align="start">
      <SplitButton
        onClick={() => setLast("salvo")}
        actions={[
          { id: "new", label: "Salvar e criar outro", onSelect: () => setLast("salvo, novo formulário") },
          { id: "draft", label: "Salvar rascunho", onSelect: () => setLast("rascunho salvo") },
        ]}
      >
        Salvar pedido
      </SplitButton>
      <Text tone="dim" size="xs">{last}</Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Ações/SplitButton`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Ação principal em um clique e alternativas na seta ao lado.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};