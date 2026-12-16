import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,ri as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [steps, setSteps] = useState([
    { id: "importar", label: "Conectar as ferramentas que você já usa" },
    { id: "projeto", label: "Criar o primeiro projeto", done: true },
    { id: "convite", label: "Convidar alguém do time" },
    { id: "tema", label: "Escolher um tema" },
  ]);
  return <ProgressTracker steps={steps} onChange={setSteps} />;
}

render(<Demo />);
`,c={title:`Feedback/ProgressTracker`,component:a,parameters:{sonido:{code:s},docs:{description:{component:'Checklist de primeiros passos com barra de progresso: cada passo é uma caixa de seleção ("feito" risca o rótulo e desenha o visto) e a barra anuncia "x de y". O `autoPlay` marca um passo por vez para demonstração e para na primeira interação. Para passos em ordem obrigatória, use o `Stepper`.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};