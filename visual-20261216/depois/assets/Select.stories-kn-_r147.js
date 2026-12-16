import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,ur as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const [value, setValue] = useState("pt");
  const [status, setStatus] = useState("playing");
  return (
    <Stack gap="lg" style={{ maxWidth: 320 }}>
      <Select
        label="Idioma"
        value={value}
        onChange={setValue}
        hint="Usado nas legendas."
        options={[
          { value: "pt", label: "Português" },
          { value: "en", label: "Inglês" },
          { value: "es", label: "Espanhol" },
          { value: "ja", label: "Japonês (em breve)", disabled: true },
        ]}
      />
      <Select
        compact
        hideLabel
        label="Status de Hollow Knight"
        value={status}
        onChange={setStatus}
        options={[
          { value: "backlog", label: "Na fila" },
          { value: "playing", label: "Jogando" },
          { value: "done", label: "Zerado" },
        ]}
      />
      <Select
        label="Região de cobrança"
        value=""
        onChange={() => {}}
        options={[
          { value: "", label: "Selecione" },
          { value: "br", label: "Brasil" },
          { value: "pt", label: "Portugal" },
        ]}
        error="Escolha a região para calcular o imposto."
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/Select`,component:i,parameters:{sonido:{code:s},docs:{description:{component:"Select nativo estilizado: bom em celular e acessível de graça. Rótulo, dica e chevron. `compact` + `hideLabel` dão a versão em linha, com o rótulo só para leitores de tela. Opção com `disabled` aparece mas não pode ser escolhida."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};