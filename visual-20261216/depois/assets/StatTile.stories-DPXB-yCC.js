import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,mn as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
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
      <StatTile label="Água hoje" value="1,4 L" hint="meta de 2 L" tone="info">
        <ProgressBar value={0.7} label="Água bebida hoje" />
      </StatTile>
    </Grid>
  );
}

render(<Demo />);
`,c={title:`Dados/StatTile`,component:r,parameters:{sonido:{code:s},docs:{description:{component:"Número compacto do mika: rótulo espaçado em caixa alta, tom (`accent`, `success`, `warning`, `danger`, `info`), dica e clique opcional. Quando o valor muda, ele entra de novo subindo 4px."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};