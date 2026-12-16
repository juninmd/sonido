import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{It as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [text, setText] = useState("Resumo curto da coleção em duas linhas.");
  const [saved, setSaved] = useState("");
  return (
    <Stack gap="xl">
      <Grid min="260px">
        <TextArea
          label="Resumo da coleção"
          hint="Aparece no topo da biblioteca. Ctrl+Enter salva."
          placeholder="Escreva em até duas linhas..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={200}
          counter
          expandable
          onSubmitShortcut={(value) => setSaved(value)}
        />
        <TextArea
          label="Notas internas"
          optional
          placeholder="Só a equipe vê isto."
          minRows={2}
          maxRows={4}
        />
      </Grid>
      {saved && <Text tone="dim">Salvo: {saved}</Text>}
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/TextArea`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Área de texto multilinha no mesmo visual do `TextField`: rótulo, dica, erro e contador ligados por `aria-describedby`. Ela cresce com o texto entre `minRows` e `maxRows` e depois rola por dentro; `expandable` dá mais espaço com um botão, e Ctrl+Enter (Cmd+Enter no Mac) chama `onSubmitShortcut` sem trocar a quebra de linha do Enter."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};