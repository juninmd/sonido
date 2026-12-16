import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,ll as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  return (
    <Stack direction="row" wrap={false} align="stretch">
      <Popover
        label="Compartilhar"
        trigger={(p) => (
          <Button variant="secondary" {...p}>
            Compartilhar
          </Button>
        )}
      >
        {(close) => (
          <Stack gap="sm">
            <strong>Compartilhar lista</strong>
            <TextField label="Link" defaultValue="https://sonido.dev/l/42" />
            <Button onClick={close}>Copiar e fechar</Button>
          </Stack>
        )}
      </Popover>
      <Popover
        label="Ajuda"
        placement="bottom-end"
        trigger={(p) => (
          <Button variant="ghost" {...p}>
            O que é isso?
          </Button>
        )}
      >
        <Text as="p">Alinha pelo fim do gatilho com placement="bottom-end".</Text>
      </Popover>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Superfícies/Popover`,component:r,parameters:{sonido:{code:s},docs:{description:{component:"Camada flutuante ancorada no gatilho. Vira para cima quando falta espaço, fecha com Esc ou clique fora e devolve o foco. É a base do `DatePicker`."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};