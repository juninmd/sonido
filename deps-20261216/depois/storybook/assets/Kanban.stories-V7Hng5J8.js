import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Ma as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const [cards, setCards] = useState([
    { id: "1", column: "todo", title: "Conferir estoque" },
    { id: "2", column: "todo", title: "Responder avaliações" },
    { id: "3", column: "doing", title: "Montar pedido #1042" },
  ]);
  return (
    <Kanban
      label="Tarefas da loja"
      columns={[
        { id: "todo", title: "A fazer" },
        { id: "doing", title: "Fazendo" },
        { id: "done", title: "Feito" },
      ]}
      cards={cards}
      onMove={(id, column) => setCards(cards.map((c) => (c.id === id ? { ...c, column } : c)))}
    />
  );
}

render(<Demo />);
`,c={title:`Dados/Kanban`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Quadro em colunas com arrastar e o seletor Mover para, que funciona no teclado e no toque.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};