import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{La as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [code, setCode] = useState("");
  return (
    <Stack gap="md">
      <InputOTP
        maxLength={6}
        value={code}
        onChange={setCode}
        onComplete={(c) => console.log("código completo", c)}
        aria-label="Código de verificação"
      >
        <InputOTP.Group>
          <InputOTP.Slot index={0} />
          <InputOTP.Slot index={1} />
          <InputOTP.Slot index={2} />
        </InputOTP.Group>
        <InputOTP.Separator />
        <InputOTP.Group>
          <InputOTP.Slot index={3} />
          <InputOTP.Slot index={4} />
          <InputOTP.Slot index={5} />
        </InputOTP.Group>
      </InputOTP>
      <Text>{code.length === 6 ? "Código completo: " + code : "Digite os 6 dígitos, cole o código ou use as setas."}</Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/InputOTP`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Código de uso único em caixinhas. Aceita colar o código inteiro, setas para mover o cursor e backspace; o celular sugere o código recebido por SMS (`autocomplete="one-time-code"`). Por padrão só aceita dígitos: use `pattern` para outros caracteres.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};