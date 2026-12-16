import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ua as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  return (
    <Stack gap="md">
      <Text size="sm">
        Veja o perfil de{" "}
        <HoverCard openDelay={400} closeDelay={200}>
          <HoverCard.Trigger>
            <a href="#perfil">@ana.souza</a>
          </HoverCard.Trigger>
          <HoverCard.Content align="start">
            <Stack gap="xs">
              <Text weight="strong">Ana Souza</Text>
              <Text tone="dim" size="xs">
                Designer de produto. Entrou em 2021.
              </Text>
            </Stack>
          </HoverCard.Content>
        </HoverCard>{" "}
        na equipe.
      </Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Superfícies/HoverCard`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Cartão de pré-visualização: abre com o ponteiro após `openDelay` ms ou na hora com o foco no gatilho, fecha após `closeDelay` ms ao sair. Esc fecha. Use para informação extra, não para ações."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};