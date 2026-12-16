import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,ro as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  return (
    <Grid min="200px" max={4} gap="lg">
      <Grid.Item span={2}>
        <Stat label="Horas no mês" value={86} />
      </Grid.Item>
      <Stat label="Gasto" value={342.9} format={(n) => formatBrl(n)} />
      <Stat label="Conquistas" value={1284} />
      <Stat label="Amigos online" value={12} />
    </Grid>
  );
}

render(<Demo />);
`,c={title:`Layout/Grid`,component:i,parameters:{sonido:{code:s},docs:{description:{component:"Grade responsiva sem media query: `min` é a largura mínima da coluna e `max` o limite de colunas. Cai para 1 coluna no celular sem rolagem lateral, e cartões da mesma linha ficam com a mesma altura. `<Grid.Item span={2}>` ocupa mais de uma coluna a partir de 640px (no celular volta a 1); mantenha `span` até o número de colunas da grade."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};