import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Ba as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const [link, setLink] = useState("minha-colecao");
  return (
    <Stack gap="md" style={{ maxWidth: 420 }}>
      <InputGroup>
        <InputGroup.Text>sonido.dev/</InputGroup.Text>
        <InputGroup.Input
          aria-label="Endereço da coleção"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />
        <InputGroup.Button onClick={() => navigator.clipboard?.writeText(link)}>Copiar</InputGroup.Button>
      </InputGroup>
      <InputGroup>
        <InputGroup.Addon>R$</InputGroup.Addon>
        <InputGroup.Input aria-label="Valor" inputMode="decimal" placeholder="0,00" />
        <InputGroup.Addon align="inline-end">BRL</InputGroup.Addon>
      </InputGroup>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/InputGroup`,component:n,parameters:{sonido:{code:s},docs:{description:{component:"Campo com texto, ícone ou botão colados na mesma borda. Use `InputGroup.Input` como o único campo de texto do grupo; os demais elementos são decorativos ou botões."}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};