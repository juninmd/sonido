import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,il as i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [decision, setDecision] = useState(undefined);
  return (
    <ApprovalCard
      title="Posso executar este comando?"
      detail="npm run build && npm test"
      allowAlways
      decision={decision}
      onDecide={setDecision}
    />
  );
}

render(<Demo />);
`,c={title:`IA/ApprovalCard`,component:i,parameters:{sonido:{code:s},docs:{description:{component:`Pedido de permissão de um assistente antes de executar uma ação.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};