import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Go as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [picked, setPicked] = useState("");
  return (
    <Stack gap="sm">
      <EmojiPicker label="Reagir" onSelect={setPicked} />
      <Text tone="dim" size="xs">{picked ? "Escolhido: " + picked : "Nada escolhido."}</Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/EmojiPicker`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Grade de emojis com busca por nome em pt-BR.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};