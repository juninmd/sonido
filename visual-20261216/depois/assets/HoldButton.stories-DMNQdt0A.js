import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ya as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [count, setCount] = useState(0);
  return (
    <Stack direction="row">
      <HoldButton onConfirm={() => setCount(count + 1)}>Segure para apagar</HoldButton>
      <Text tone="dim" size="xs">
        {"Apagados: " + count}
      </Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Ações/HoldButton`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Confirma segurando o botão: soltar antes cancela. Funciona com toque, mouse, Espaço e Enter; leitor de tela confirma com dois cliques.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};