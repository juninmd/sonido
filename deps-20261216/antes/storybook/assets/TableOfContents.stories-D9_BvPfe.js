import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Xt as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const sections = [
    { id: "toc-entrega", label: "Entrega" },
    { id: "toc-prazos", label: "Prazos", level: 2 },
    { id: "toc-troca", label: "Troca e devolução" },
  ];
  return (
    <Grid min="220px">
      <TableOfContents items={sections} />
      <Stack gap="xl">
        {sections.map((s) => (
          <Stack key={s.id} gap="xs" id={s.id} style={{ minHeight: 200 }}>
            <Text weight="strong">{s.label}</Text>
            <Text tone="dim">Detalhes sobre esta seção.</Text>
          </Stack>
        ))}
      </Stack>
    </Grid>
  );
}

render(<Demo />);
`,c={title:`Navegação/TableOfContents`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Índice da página que marca a seção visível enquanto a pessoa rola.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};