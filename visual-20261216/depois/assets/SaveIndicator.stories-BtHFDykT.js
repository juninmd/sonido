import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Er as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const ST = [
  ["dirty", "Alterado"],
  ["saving", "Salvando"],
  ["saved", "Salvo"],
  ["error", "Erro"],
];
function Demo() {
  const [value, setValue] = useState("saving");
  return (
    <Stack direction="row" gap="lg">
      <Tabs
        variant="pill"
        label="Estado"
        items={ST.map(([key, label]) => ({ key, label }))}
        value={value}
        onChange={setValue}
      />
      <SaveIndicator state={value} error="Sem conexão" hideAfter={60000} />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Feedback/SaveIndicator`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Estado do salvamento automático (mika): `dirty` pisca um ponto, `saving` gira, `saved` aparece com mola e some em 3s, `error` vira `role=alert` com a mensagem no title."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};