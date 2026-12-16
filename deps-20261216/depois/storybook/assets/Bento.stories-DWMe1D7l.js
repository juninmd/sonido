import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Bc as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const c = (t, w) => (
    <Card key={t} surface="solid" className={w ? "sn-bento__wide" : ""}>
      <CardTitle>{t}</CardTitle>
      <CardBody>{w ? "Ocupa duas colunas." : "Base de 220px."}</CardBody>
    </Card>
  );
  return (
    <Bento minItem={220}>
      {c("Agenda", true)}
      {c("Clima")}
      {c("Tarefas")}
      {c("Notas")}
      {c("Trânsito", true)}
    </Bento>
  );
}

render(<Demo />);
`,c={title:`Superfícies/Bento`,component:n,parameters:{sonido:{code:s},docs:{description:{component:"Grade bento do mika. `auto` usa flex que quebra (sem trilhas vazias quando sobra espaço); 1–3 colunas fixas também. Itens com `.sn-bento__wide` ocupam o dobro."}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};