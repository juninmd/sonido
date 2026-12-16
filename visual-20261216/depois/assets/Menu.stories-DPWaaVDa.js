import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ji as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [lValue, setLValue] = useState("nada ainda");
  const it = (k, lb, i, sc, d) => ({
    key: k,
    label: lb,
    icon: i ? <Icon name={i} /> : null,
    shortcut: sc,
    danger: d,
    onSelect: () => {
      setLValue(lb);
    },
  });
  return (
    <Stack direction="row" align="start">
      <Menu
        variant="ghost"
        trigger="Ações"
        items={[
          it("fav", "Favoritar", "heart", "F"),
          it("tag", "Adicionar tag", "tag", "T"),
          it("share", "Compartilhar", "mail"),
          { key: "s", separator: true, label: "", onSelect: () => {} },
          it("del", "Remover da biblioteca", null, "Del", true),
        ]}
      />
      <Text tone="dim" size="xs">
        {"Escolhido: "}
        <b>{lValue}</b>
      </Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Navegação/Menu`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Menu suspenso acessível (botão + `role=menu`): setas, Home/End, Esc, Tab fecha, atalhos à direita e item `danger`. Usado pelo ThemeSwitcher."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};