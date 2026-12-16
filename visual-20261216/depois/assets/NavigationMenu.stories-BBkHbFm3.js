import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ii as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  return (
    <NavigationMenu>
      <NavigationMenu.List>
        <NavigationMenu.Item value="produtos">
          <NavigationMenu.Trigger>Produtos</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <Stack gap="xs">
              <NavigationMenu.Link href="#componentes">Componentes</NavigationMenu.Link>
              <NavigationMenu.Link href="#tokens">Tokens</NavigationMenu.Link>
            </Stack>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="recursos">
          <NavigationMenu.Trigger>Recursos</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <Stack gap="xs">
              <NavigationMenu.Link href="#docs">Documentação</NavigationMenu.Link>
              <NavigationMenu.Link href="#changelog">Changelog</NavigationMenu.Link>
            </Stack>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Link href="#precos" active>
            Preços
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu>
  );
}

render(<Demo />);
`,c={title:`Navegação/NavigationMenu`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Navegação com painéis: clique abre o painel de um item, hover troca entre itens abertos, setas vão entre gatilhos, Esc fecha e devolve o foco. `NavigationMenu.Link` com `active` marca a página atual."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};