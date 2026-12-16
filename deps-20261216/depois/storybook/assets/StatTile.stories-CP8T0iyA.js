import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,hn as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=n(),s=`function Demo() {
  const [value, setValue] = useState(12);
  return (
    <Grid min="150px" gap="md">
      <StatTile
        label="Mensagens"
        value={value}
        hint="clique para somar"
        onClick={() => {
          setValue(value + 1);
        }}
        tone="accent"
        icon={<Icon name="mail" />}
      />
      <StatTile label="Ativos" value="8/9" tone="success" />
      <StatTile label="Erros" value={2} tone="danger" />
      <StatTile label="Latência" value="240 ms" tone="info" />
      <StatTile label="Versão" value="2.4.1" />
    </Grid>
  );
}

render(<Demo />);
`,c={title:`Dados/StatTile`,component:r,parameters:{sonido:{code:s},docs:{description:{component:"Número compacto do mika: rótulo espaçado em caixa alta, tom (`accent`, `success`, `warning`, `danger`, `info`), dica e clique opcional. Quando o valor muda, ele entra de novo subindo 4px."}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};