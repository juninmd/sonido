import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,uu as i,ys as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=i(),s=`function Demo() {
  const [date, setDate] = useState("");
  return (
    <Stack gap="sm">
      <DateInput label="Data de nascimento" value={date} onChange={setDate} hint="Ex.: 28 11 1990" />
      <Text tone="dim" size="xs">
        {"Valor: " + (date || "incompleto")}
      </Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/DateInput`,component:a,parameters:{sonido:{code:s},docs:{description:{component:`Data digitada em três campos na ordem do idioma, com avanço automático, colagem e validação. Bom para nascimento e documentos.`}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};