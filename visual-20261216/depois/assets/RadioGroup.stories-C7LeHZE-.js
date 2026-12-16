import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Hr as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [value, setValue] = useState("m");
  const [value2, setValue2] = useState("pro");
  return (
    <Grid min="260px">
      <RadioGroup
        label="Dificuldade"
        value={value}
        onChange={setValue}
        options={[
          { value: "f", label: "Fácil" },
          { value: "m", label: "Normal" },
          { value: "d", label: "Difícil", description: "Sem checkpoints" },
        ]}
      />
      <RadioGroup
        label="Plano"
        variant="cards"
        value={value2}
        onChange={setValue2}
        options={[
          { value: "free", label: "Grátis", description: "1 perfil" },
          { value: "pro", label: "Pro", description: "Perfis ilimitados" },
        ]}
        error="Escolha um plano para continuar."
      />
    </Grid>
  );
}

render(<Demo />);
`,c={title:`Formulários/RadioGroup`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Grupo de opções em `list` ou `cards`, com navegação por setas (roving tabindex)."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};