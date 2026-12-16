import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{fr as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [periodo, setPeriodo] = useState("semana");
  return (
    <Stack align="start">
      <SegmentedControl
        label="Período do relatório"
        value={periodo}
        onChange={setPeriodo}
        options={[
          { value: "dia", label: "Dia" },
          { value: "semana", label: "Semana" },
          { value: "mes", label: "Mês" },
          { value: "ano", label: "Ano" },
        ]}
      />
      <Text size="xs" tone="dim">Mostrando: {periodo}</Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/SegmentedControl`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Escolha única entre 2 e 6 opções, com um polegar que desliza e pode ser arrastado. Diferente de Tabs, escolhe um valor e não troca de painel.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};