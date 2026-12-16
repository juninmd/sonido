import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gc as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const t = [
    "neutral",
    "accent",
    "violet",
    "aqua",
    "gold",
    "info",
    "success",
    "warning",
    "danger",
  ];
  return (
    <Stack>
      <Stack direction="row">
        {t.map((x) => (
          <Badge key={x} tone={x}>
            {x}
          </Badge>
        ))}
      </Stack>
      <Stack direction="row">
        <Badge tone="success" dot>
          Instalado
        </Badge>
        <Badge tone="accent" live>
          Ao vivo
        </Badge>
        <Badge tone="gold" appearance="solid" icon={<Icon name="star" size={14} />}>
          4.8
        </Badge>
        <Badge tone="accent" appearance="solid">
          Novo
        </Badge>
        <Badge tone="info" appearance="solid">
          Info
        </Badge>
        <Badge appearance="count">12</Badge>
        <Badge appearance="count">248</Badge>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Exibição/Badge`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Pílula para status, contagem ou categoria. O tom segue a função da cor: `accent` ação, `aqua` progresso, `gold` destaque, estados para sucesso/aviso/erro."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};