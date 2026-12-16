import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,rt as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  return (
    <Stack direction="row" style={{ paddingTop: "var(--sn-space-6)" }}>
      <Tooltip content="Adicionar aos favoritos">
        <Button size="icon" variant="secondary" aria-label="Favoritar">
          <Icon name="heart" />
        </Button>
      </Tooltip>
      <Tooltip content={<>Buscar <Kbd>/</Kbd></>}>
        <Button variant="secondary" iconStart={<Icon name="search" />}>
          Buscar
        </Button>
      </Tooltip>
      <Tooltip content="Abaixo também" side="bottom">
        <Button variant="ghost">Passe o mouse</Button>
      </Tooltip>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Exibição/Tooltip`,component:a,parameters:{sonido:{code:s},docs:{description:{component:"Dica curta no hover e no foco do teclado, ligada ao gatilho por `aria-describedby`. Só CSS, sem portal: use em botões e links, nunca para informação essencial."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};