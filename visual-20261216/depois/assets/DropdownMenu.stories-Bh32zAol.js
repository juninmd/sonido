import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,tu as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const [side, setSide] = useState(true);
  const [view, setView] = useState("lista");
  const [last, setLast] = useState("nada ainda");
  return (
    <Stack direction="row" align="start">
      <DropdownMenu>
        <DropdownMenu.Trigger>Ações</DropdownMenu.Trigger>
        <DropdownMenu.Content>
          <DropdownMenu.Label>Conta</DropdownMenu.Label>
          <DropdownMenu.Item onSelect={() => setLast("Perfil")}>
            Perfil
            <DropdownMenu.Shortcut>⌘P</DropdownMenu.Shortcut>
          </DropdownMenu.Item>
          <DropdownMenu.Item disabled>Configurações</DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.CheckboxItem checked={side} onCheckedChange={setSide}>
            Barra lateral
          </DropdownMenu.CheckboxItem>
          <DropdownMenu.Label>Visão</DropdownMenu.Label>
          <DropdownMenu.RadioGroup value={view} onValueChange={setView}>
            <DropdownMenu.RadioItem value="lista">Lista</DropdownMenu.RadioItem>
            <DropdownMenu.RadioItem value="grade">Grade</DropdownMenu.RadioItem>
          </DropdownMenu.RadioGroup>
          <DropdownMenu.Separator />
          <DropdownMenu.Sub>
            <DropdownMenu.SubTrigger>Compartilhar</DropdownMenu.SubTrigger>
            <DropdownMenu.SubContent>
              <DropdownMenu.Item onSelect={() => setLast("E-mail")}>E-mail</DropdownMenu.Item>
              <DropdownMenu.Item onSelect={() => setLast("Link")}>Copiar link</DropdownMenu.Item>
            </DropdownMenu.SubContent>
          </DropdownMenu.Sub>
          <DropdownMenu.Separator />
          <DropdownMenu.Item variant="destructive" onSelect={() => setLast("Sair")}>
            Sair
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu>
      <Text tone="dim" size="xs">
        {"Última ação: "}
        <b>{last}</b>
      </Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Navegação/DropdownMenu`,component:i,parameters:{sonido:{code:s},docs:{description:{component:"Menu suspenso com itens, marcar, rádio, submenus, rótulos e atalhos. Setas navegam, Esc devolve o foco ao gatilho, clique fora fecha. Use `DropdownMenu.Content` com `align` para alinhar à direita."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};