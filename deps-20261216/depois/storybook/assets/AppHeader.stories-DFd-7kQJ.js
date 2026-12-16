import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,ol as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <AppHeader
      brand={<Text weight="strong">Sonido</Text>}
      brandIcon={<Icon name="film" />}
      brandHref="#"
      links={[
        { label: "Componentes", href: "#", current: true },
        { label: "Blocos", href: "#" },
        { label: "Temas", href: "#" },
      ]}
      search={<Button size="sm" variant="secondary" iconStart={<Icon name="search" />}>Buscar…</Button>}
      searchCompact={<Button size="icon" variant="secondary" aria-label="Buscar"><Icon name="search" /></Button>}
      actions={<Button size="sm" variant="primary">Instalar</Button>}
      onMenu={() => setOpen(!open)}
      menuOpen={open}
    />
  );
}

render(<Demo />);
`,c={title:`Navegação/AppHeader`,component:a,parameters:{sonido:{code:s},docs:{description:{component:"Barra superior de uma linha para o app. Em tela larga mostra marca, links, busca e ações; abaixo de 560px a marca vira ícone, os links somem e a busca usa a versão compacta. Nada quebra em duas linhas. Use `onMenu` para abrir o menu lateral do celular."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};