import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{ea as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [cpf, setCpf] = useState("12345678909");
  const [cnpj, setCnpj] = useState("11222333000100");
  const [cep, setCep] = useState("01310100");
  const [tel, setTel] = useState("11987654321");
  return (
    <Stack gap="lg" style={{ maxWidth: 300 }}>
      <MaskedField label="CPF" mask="cpf" value={cpf} onChange={setCpf} />
      <MaskedField label="CNPJ" mask="cnpj" value={cnpj} onChange={setCnpj} hint="Saia do campo: este CNPJ é inválido." />
      <MaskedField label="CEP" mask="cep" value={cep} onChange={setCep} />
      <MaskedField label="Celular" mask="phone" value={tel} onChange={setTel} />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/MaskedField`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Máscaras brasileiras (CPF, CNPJ, CEP e telefone) com validação de dígito verificador ao sair do campo. Entrega só os dígitos.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};