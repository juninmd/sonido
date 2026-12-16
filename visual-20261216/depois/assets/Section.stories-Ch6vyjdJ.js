import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gr as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  return (
    <>
      <Section
        spacing="sm"
        title="Jogando agora"
        description="Os três jogos com mais horas nesta semana."
        action={<Button variant="ghost">Ver biblioteca</Button>}
      >
        <Grid min="180px" max={3}>
          <Card>Hollow Knight</Card>
          <Card>Outer Wilds</Card>
          <Card>Celeste</Card>
        </Grid>
      </Section>
      <Section spacing="sm" title="Conquistas" level={3}>
        <ProgressBar label="Hollow Knight" value={62} />
      </Section>
    </>
  );
}

render(<Demo />);
`,c={title:`Layout/Section`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Bloco de página com título, descrição, uma ação e ritmo vertical da escala (`spacing`). Começa direto no título, sem sobrelinha, selo ou numeração decorativa. Seções vizinhas não somam o espaço duas vezes."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};