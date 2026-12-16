import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ki as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [last, setLast] = useState("nada ainda");
  const pick = (label) => () => setLast(label);
  return (
    <Stack gap="md">
      <Menubar>
        <Menubar.Menu value="arquivo">
          <Menubar.Trigger>Arquivo</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item onSelect={pick("Novo")}>
              Novo
              <Menubar.Shortcut>⌘N</Menubar.Shortcut>
            </Menubar.Item>
            <Menubar.Item onSelect={pick("Abrir")}>Abrir</Menubar.Item>
            <Menubar.Separator />
            <Menubar.Item onSelect={pick("Salvar")}>
              Salvar
              <Menubar.Shortcut>⌘S</Menubar.Shortcut>
            </Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu value="editar">
          <Menubar.Trigger>Editar</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item onSelect={pick("Desfazer")}>Desfazer</Menubar.Item>
            <Menubar.Item onSelect={pick("Refazer")}>Refazer</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar>
      <Text tone="dim" size="xs">
        {"Última ação: "}
        <b>{last}</b>
      </Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Navegação/Menubar`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Barra de menus (`role=menubar`). Setas esquerda e direita trocam de menu e abrem o vizinho; com um menu aberto, o hover troca para outro título. Esc fecha e devolve o foco ao título."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};