import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{bi as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [error, setError] = useState("");
  const [ok, setOk] = useState(false);
  return (
    <Stack gap="sm">
      <PinPad
        label="PIN do caixa (teste 1234)"
        error={error}
        onComplete={(pin) => {
          setOk(pin === "1234");
          setError(pin === "1234" ? "" : "PIN incorreto");
        }}
      />
      <Text tone="dim" size="xs">
        {ok ? "Caixa liberado." : "Caixa bloqueado."}
      </Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/PinPad`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Teclado numérico na tela para PIN em caixa e quiosque; aceita o teclado físico e nunca anuncia os dígitos.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};