import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,lr as i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [lang, setLang] = useState("pt");
  const [status, setStatus] = useState("playing");
  const [region, setRegion] = useState("");
  return (
    <Stack gap="lg" style={{ maxWidth: 320 }}>
      <SelectMenu
        label="Idioma"
        value={lang}
        onChange={setLang}
        hint="Usado nas legendas."
        options={[
          { value: "pt", label: "Português", description: "Brasil" },
          { value: "en", label: "Inglês", description: "Estados Unidos" },
          { value: "es", label: "Espanhol" },
          { value: "ja", label: "Japonês (em breve)", disabled: true },
        ]}
      />
      <SelectMenu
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
      <SelectMenu
        label="Região de cobrança"
        placeholder="Selecione"
        value={region}
        onChange={setRegion}
        name="regiao"
        error={region ? undefined : "Escolha a região para calcular o imposto."}
        options={[
          { value: "br", label: "Brasil" },
          { value: "pt", label: "Portugal" },
        ]}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/SelectMenu`,component:i,parameters:{sonido:{code:s},docs:{description:{component:"Select personalizado: a lista abre com o visual do tema (vidro, ícone, descrição e marca de escolhido). Segue o padrão select-only combobox do WAI-ARIA: setas, Home, End, Enter, Espaço, Esc e busca por digitação, como o `<select>` nativo. Com `name`, o valor entra em formulários por um campo oculto. Para formulários simples no celular o `Select` nativo continua sendo a melhor escolha."}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />,
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};