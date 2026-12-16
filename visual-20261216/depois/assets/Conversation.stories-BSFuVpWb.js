import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ns as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [items, setItems] = useState(() => Array.from({ length: 8 }, (_, i) => "Mensagem " + (i + 1)));
  return (
    <Stack gap="sm">
      <Conversation label="Conversa com o assistente" height={220}>
        {items.map((item) => (
          <SpeechBubble key={item} text={item} />
        ))}
      </Conversation>
      <Button variant="secondary" onClick={() => setItems([...items, "Mensagem " + (items.length + 1)])}>
        Nova mensagem
      </Button>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`IA/Conversation`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Chat que acompanha a resposta enquanto a pessoa está no fim e para de puxar quando ela sobe.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};