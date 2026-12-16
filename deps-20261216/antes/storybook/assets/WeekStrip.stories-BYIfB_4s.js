import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{P as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const hoje = new Date();
  const dia = (n) => localIsoDate(new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + n));
  const [value, setValue] = useState(null);
  return (
    <Stack>
      <WeekStrip
        label="Próximos 7 dias"
        value={value}
        onChange={setValue}
        counts={{ [dia(0)]: 2, [dia(2)]: 5, [dia(5)]: 1 }}
      />
      <div style={{ width: 320, maxWidth: "100%" }}>
        <WeekStrip label="Próximos 7 dias, em 320 px" value={value} onChange={setValue} />
      </div>
      <Text size="xs" tone="dim">
        {value ? "Filtrando " + value : "Todos os dias"}
      </Text>
    </Stack>
  );
}

render(<Demo />);`,c={title:`Formulários/WeekStrip`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Faixa de dias para filtrar por data: dia da semana, número, selo de contagem e marca de hoje. Botões alternáveis com foco itinerante (setas, Home, End); clicar de novo desfaz a escolha. Em até 420px de largura os dias encolhem em vez de estourar; a altura do alvo segue 44px.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};