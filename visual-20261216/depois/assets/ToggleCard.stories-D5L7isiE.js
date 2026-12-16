import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{ct as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [checked, setChecked] = useState(true);
  const [checked2, setChecked2] = useState(false);
  const [checked3, setChecked3] = useState(false);
  return (
    <Bento minItem={240}>
      <ToggleCard
        title="Voz"
        description="Responde falando com a voz escolhida."
        icon={<Icon name="play" />}
        checked={checked}
        onChange={setChecked}
        detail="tts: pt-BR-Francisca"
      />
      <ToggleCard
        title="Visão"
        description="Vê a tela quando você pede ajuda."
        icon={<Icon name="search" />}
        checked={checked2}
        onChange={setChecked2}
      />
      <ToggleCard
        title="Lembretes"
        description="Avisa da agenda 10 min antes."
        icon={<Icon name="star" />}
        checked={checked3}
        onChange={setChecked3}
      />
    </Bento>
  );
}

render(<Demo />);
`,c={title:`Formulários/ToggleCard`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Cartão que liga/desliga um recurso inteiro (FeatureCard do mika). É um botão com `aria-pressed`; o ícone ganha o acento e o check se desenha."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};