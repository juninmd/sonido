import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Dn as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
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
`,c={title:`Ações/SplitButton`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Ação principal em um clique e alternativas na seta ao lado.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};