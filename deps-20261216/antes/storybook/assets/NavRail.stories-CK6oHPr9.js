import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Pi as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [value, setValue] = useState("lib");
  const [compact, setCompact] = useState(false);
  const G = [
    {
      title: "Assistir",
      items: [
        { key: "home", label: "Início", icon: <Icon name="home" />, href: "#inicio" },
        {
          key: "lib",
          label: "Biblioteca",
          icon: <Icon name="grid" />,
          badge: 248,
          href: "#biblioteca",
        },
        { key: "fav", label: "Favoritos", icon: <Icon name="heart" />, href: "#favoritos" },
      ],
    },
    {
      title: "Descobrir",
      collapsible: true,
      items: [
        { key: "deals", label: "Ofertas", icon: <Icon name="tag" />, badge: 3 },
        { key: "stats", label: "Estatísticas", icon: <Icon name="chart" /> },
      ],
    },
    {
      title: "Conta",
      items: [{ key: "me", label: "Perfil", icon: <Icon name="user" /> }],
    },
  ];
  return (
    <Stack direction="row" gap="lg" align="start">
      <NavRail
        groups={G}
        value={value}
        onChange={setValue}
        compact={compact}
        brand={compact ? "S" : "Sonido"}
      />
      <Switch checked={compact} onChange={setCompact} label="Compacto" />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Navegação/NavRail`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Menu lateral agrupado por intenção. O item ativo ganha barra em gradiente, fundo suave e brilho no ícone. `compact` deixa só ícones (88px). Item com `href` vira link: o clique chama `onChange` sem `preventDefault`, então nova aba e clique do meio funcionam."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};