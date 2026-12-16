import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,ni as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const [steps, setSteps] = useState([
    { id: "importar", label: "Conectar as ferramentas que você já usa" },
    { id: "projeto", label: "Criar o primeiro projeto", done: true },
    { id: "convite", label: "Convidar alguém do time" },
    { id: "tema", label: "Escolher um tema" },
  ]);
  return <ProgressTracker steps={steps} onChange={setSteps} />;
}

render(<Demo />);
`,c={title:`Feedback/ProgressTracker`,component:i,parameters:{sonido:{code:s},docs:{description:{component:'Checklist de primeiros passos com barra de progresso: cada passo é uma caixa de seleção ("feito" risca o rótulo e desenha o visto) e a barra anuncia "x de y". O `autoPlay` marca um passo por vez para demonstração e para na primeira interação. Para passos em ordem obrigatória, use o `Stepper`.'}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};