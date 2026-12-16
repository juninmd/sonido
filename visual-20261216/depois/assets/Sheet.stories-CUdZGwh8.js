import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Qn as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),r(),o=a(),s=`function Demo() {
  return (
    <Sheet>
      <Sheet.Trigger asChild>
        <Button>Abrir painel</Button>
      </Sheet.Trigger>
      <Sheet.Content>
        <Sheet.Header>
          <Sheet.Title>Filtros</Sheet.Title>
          <Sheet.Description>Ajuste a lista de clientes.</Sheet.Description>
        </Sheet.Header>
        <Sheet.Footer>
          <Sheet.Close asChild>
            <Button variant="secondary">Fechar</Button>
          </Sheet.Close>
        </Sheet.Footer>
      </Sheet.Content>
    </Sheet>
  );
}
render(<Demo />);`,c=`function Demo() {
  const sides = ["right", "left", "top", "bottom"];
  return (
    <Stack direction="row" gap="sm">
      {sides.map((side) => (
        <Sheet key={side} side={side}>
          <Sheet.Trigger asChild>
            <Button variant="secondary">{side}</Button>
          </Sheet.Trigger>
          <Sheet.Content>
            <Sheet.Header>
              <Sheet.Title>Painel {side}</Sheet.Title>
              <Sheet.Description>Entra e sai pelo mesmo lado.</Sheet.Description>
            </Sheet.Header>
            <Sheet.Footer>
              <Sheet.Close asChild>
                <Button variant="secondary">Fechar</Button>
              </Sheet.Close>
            </Sheet.Footer>
          </Sheet.Content>
        </Sheet>
      ))}
    </Stack>
  );
}
render(<Demo />);`,l={title:`Ações/Sheet`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Painel lateral do shadcn: é o `Dialog` com `variant="drawer"` e as mesmas partes.'}}}},u={render:()=>(0,o.jsx)(i,{code:s})},d={parameters:{sonido:{code:c}},render:()=>(0,o.jsx)(i,{code:c})},f=[`Exemplo`,`Lados`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    sonido: {
      code: sidesCode
    }
  },
  render: () => <LiveExample code={sidesCode} />
}`,...d.parameters?.docs?.source}}}})))()}p();export{u as Exemplo,d as Lados,f as __namedExportsOrder,l as default};