import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ls as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [last, setLast] = useState("nada ainda");
  return (
    <Stack gap="md">
      <ContextMenu>
        <ContextMenu.Trigger>
          <Card>
            <Text size="sm">Clique direito aqui, ou foque e pressione Shift+F10</Text>
          </Card>
        </ContextMenu.Trigger>
        <ContextMenu.Content>
          <ContextMenu.Item onSelect={() => setLast("Copiar")}>
            Copiar
            <ContextMenu.Shortcut>⌘C</ContextMenu.Shortcut>
          </ContextMenu.Item>
          <ContextMenu.Item onSelect={() => setLast("Colar")}>
            Colar
            <ContextMenu.Shortcut>⌘V</ContextMenu.Shortcut>
          </ContextMenu.Item>
          <ContextMenu.Separator />
          <ContextMenu.Sub>
            <ContextMenu.SubTrigger>Mover para</ContextMenu.SubTrigger>
            <ContextMenu.SubContent>
              <ContextMenu.Item onSelect={() => setLast("Arquivo")}>Arquivados</ContextMenu.Item>
              <ContextMenu.Item onSelect={() => setLast("Lixeira")}>Lixeira</ContextMenu.Item>
            </ContextMenu.SubContent>
          </ContextMenu.Sub>
          <ContextMenu.Separator />
          <ContextMenu.Item variant="destructive" onSelect={() => setLast("Excluir")}>
            Excluir
          </ContextMenu.Item>
        </ContextMenu.Content>
      </ContextMenu>
      <Text tone="dim" size="xs">
        {"Última ação: "}
        <b>{last}</b>
      </Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Navegação/ContextMenu`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Menu de contexto: abre com clique direito ou Shift+F10 sobre o gatilho, na posição do ponteiro (ou do foco). Mesmas peças do DropdownMenu; Esc devolve o foco ao elemento que estava focado.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};