import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{To as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [value, setValue] = useState("pc");
  const [multi, setMulti] = useState(["rpg"]);
  return (
    <Stack>
    <FilterChips
      label="Plataforma"
      value={value}
      onChange={setValue}
      allLabel="Todos"
      allCount={248}
      chips={[
        { key: "pc", label: "PC", count: 131, icon: <Icon name="grid" /> },
        { key: "ps", label: "PlayStation", count: 64 },
        { key: "sw", label: "Switch", count: 38 },
        { key: "retro", label: "Retrô", count: 15 },
      ]}
    />
    <FilterChips
      multiple
      label="Gêneros"
      values={multi}
      onChangeValues={setMulti}
      allLabel="Todos"
      chips={[
        { key: "rpg", label: "RPG", count: 42 },
        { key: "acao", label: "Ação", count: 31 },
        { key: "puzzle", label: "Puzzle", count: 18 },
        { key: "indie", label: "Indie", count: 27 },
      ]}
    />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/FilterChips`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Grupo de filtro com `aria-pressed`. No modo simples, clicar no chip ativo volta a `null` (todos); com `multiple`, cada chip liga/desliga sozinho e "Todos" limpa a seleção. Use `allLabel` para o chip "Todos"; cada chip aceita um `icon` decorativo.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};