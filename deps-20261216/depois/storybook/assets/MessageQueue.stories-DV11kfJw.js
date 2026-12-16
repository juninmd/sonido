import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Ui as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const [items, setItems] = useState([
    { id: "1", text: "Agora mostre por região" },
    { id: "2", text: "E exporte em CSV" },
  ]);
  return <MessageQueue items={items} onRemove={(id) => setItems(items.filter((i) => i.id !== id))} />;
}

render(<Demo />);
`,c={title:`IA/MessageQueue`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Mensagens esperando o assistente terminar a resposta atual.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};