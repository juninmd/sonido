import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Hi as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [items, setItems] = useState([
    { id: "1", text: "Agora mostre por região" },
    { id: "2", text: "E exporte em CSV" },
  ]);
  return <MessageQueue items={items} onRemove={(id) => setItems(items.filter((i) => i.id !== id))} />;
}

render(<Demo />);
`,c={title:`IA/MessageQueue`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Mensagens esperando o assistente terminar a resposta atual.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};