import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,jo as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),r(),o=a(),s=`function Demo() {
  const [email, setEmail] = useState("ana@");
  const invalid = !email.includes(".");
  return (
    <Field.Group style={{ maxWidth: 420 }}>
      <Field invalid={invalid}>
        <Field.Label htmlFor="email">E-mail</Field.Label>
        <InputGroup>
          <InputGroup.Addon>@</InputGroup.Addon>
          <InputGroup.Input
            id="email"
            value={email}
            aria-invalid={invalid}
            aria-describedby="email-ajuda email-erro"
            onChange={(e) => setEmail(e.target.value)}
          />
        </InputGroup>
        <Field.Description id="email-ajuda">Usaremos só para avisar sobre a conta.</Field.Description>
        <Field.Error id="email-erro" errors={invalid ? [{ message: "Falta o domínio, ex.: ana@exemplo.com" }] : []} />
      </Field>
      <Field orientation="horizontal">
        <Switch defaultChecked label="Receber avisos por e-mail" />
      </Field>
    </Field.Group>
  );
}

render(<Demo />);
`,c={title:`Formulários/Field`,component:n,parameters:{sonido:{code:s},docs:{description:{component:"Bloco de formulário com rótulo, descrição e erro, ligados por `id` e `aria-describedby`. Monte com `Field.Group` quando houver vários campos."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};