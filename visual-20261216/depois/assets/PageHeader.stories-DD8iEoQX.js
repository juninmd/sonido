import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ei as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [checked, setChecked] = useState(true);
  return (
    <Stack gap="lg">
    <PageHeader
      icon={<Icon name="chart" />}
      title="Uso de modelos"
      titleAs="h1"
      pills={[
        <Badge key={1} tone="success" live>
          Conectado
        </Badge>,
        <Badge key={2} tone="violet">
          3 provedores
        </Badge>,
      ]}
      description="Quanto cada assistente consumiu hoje e quando a cota renova."
      actions={[
        <Switch key={1} checked={checked} onChange={setChecked} label="Alertas" />,
        <Button key={2} size="sm" variant="secondary">
          Atualizar
        </Button>,
      ]}
      aside={[
        <StatTile key={1} label="Hoje" value="R$ 4,20" tone="accent" />,
        <StatTile key={2} label="Pedidos" value="1.284" />,
      ]}
      note="Os números vêm da API de cada provedor e atualizam a cada 5 minutos."
    />
    <PageHeader
      accent
      icon={<Icon name="heart" />}
      title="Com a lavada do acento"
      description="O mesmo cabeçalho com o gradiente radial e o brilho do ícone na cor da página."
    />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Superfícies/PageHeader`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Cabeçalho canônico de página (PageHero do mika): ícone com brilho no acento, título com o estado ao lado (use `Badge live`; nunca uma sobrelinha acima do título), descrição, ações, uma grade de `StatTile` à direita e uma nota de contexto no rodapé. O título é `h2`; use `titleAs="h1"` quando ele for o título da página.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};