import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Fn as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const [items, setItems] = useState([
    { id: "1", label: "Nightcall", meta: "4:18" },
    { id: "2", label: "Midnight City", meta: "4:03" },
    { id: "3", label: "Intro", meta: "2:08" },
  ]);
  const move = (from, to) => {
    const next = items.slice();
    const moved = next.splice(from, 1)[0];
    next.splice(to, 0, moved);
    setItems(next);
  };
  return (
    <SortableList
      label="Fila de reprodução"
      items={items}
      onReorder={move}
      onRemove={(id) => setItems(items.filter((item) => item.id !== id))}
    />
  );
}

render(<Demo />);
`,c={title:`Ações/SortableList`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Lista com ordem ajustável: arraste uma linha ou use os botões de subir e descer, que funcionam no teclado. O app controla o array e recebe as posições de origem e destino.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};