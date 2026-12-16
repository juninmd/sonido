import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Ko as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const [picked, setPicked] = useState("");
  return (
    <Stack gap="sm">
      <EmojiPicker label="Reagir" onSelect={setPicked} />
      <Text tone="dim" size="xs">{picked ? "Escolhido: " + picked : "Nada escolhido."}</Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/EmojiPicker`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Grade de emojis com busca por nome em pt-BR.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};