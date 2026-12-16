import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Y as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const [sel, setSel] = useState("button");
  const items = [
    {
      id: "src",
      label: "src",
      meta: "12",
      children: [
        {
          id: "components",
          label: "components",
          children: [
            { id: "button", label: "Button.tsx", meta: "2 KB" },
            { id: "dialog", label: "Dialog.tsx", meta: "3 KB" },
          ],
        },
        { id: "tokens", label: "tokens.css", meta: "9 KB" },
      ],
    },
    { id: "readme", label: "README.md", meta: "6 KB" },
  ];
  return (
    <div style={{ maxWidth: 320 }}>
      <TreeView label="Arquivos" items={items} selected={sel} onSelect={setSel} defaultExpanded={["src", "components"]} />
    </div>
  );
}

render(<Demo />);
`,c={title:`Navegação/TreeView`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Árvore (padrão tree ARIA): setas abrem, fecham e navegam; Home/End; digitar uma letra pula para o item.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};