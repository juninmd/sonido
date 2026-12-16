import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [value, setValue] = useState(4);
  return (
    <Stack direction="row" gap="xl">
      <Rating value={value} onChange={setValue} label="Sua nota" size={26} />
      <Rating value={3.6} label="Média da comunidade" />
      <Text tone="dim" size="xs">
        {"Sua nota: " + value}
      </Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/Rating`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Estrelas em gold (gold = avaliação). Sem `onChange` mostra frações; com `onChange` vira radiogroup com setas."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};