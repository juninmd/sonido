import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Tc as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [dia, setDia] = useState(new Date(2026, 10, 28));
  return (
    <Stack gap="md" align="start">
      <Card>
        <Calendar value={dia} onChange={setDia} isDisabled={(d) => d.getDay() === 0} />
      </Card>
      <Text size="xs" tone="dim">
        Domingos bloqueados. Escolhido: {dia.toLocaleDateString("pt-BR")}
      </Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/Calendar`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Calendário mensal com mês e dias da semana no locale do `SonidoProvider`. Setas, Home/End e PageUp/PageDown navegam; `min`, `max` e `isDisabled` bloqueiam dias."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};