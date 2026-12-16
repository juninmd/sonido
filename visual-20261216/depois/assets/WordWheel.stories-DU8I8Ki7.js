import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [picked, setPicked] = React.useState("—");
  const items = [
    ["Eleições", 98, "danger"], ["Dólar", 90, "warning"], ["Copa", 84, "success"], ["IA", 80, "accent"],
    ["Clima", 70, "info"], ["Bitcoin", 66, "gold"], ["Greve", 60, "neutral"], ["Cinema", 52, "violet"],
    ["Rock in Rio", 48, "aqua"], ["Selic", 44, "gold"], ["Foguete", 40, "info"], ["Vacina", 36, "success"],
  ].map(([label, score, tone]) => ({ id: label, label, score, tone }));
  return (
    <Stack gap="md" align="center">
      <WordWheel items={items} label="Termos em alta" onActivate={(w) => setPicked(w.item.label)} />
      <Text>Ativado: {picked}</Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Dados/WordWheel`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Roda de palavras: itens em três anéis que giram com inércia. Arraste, use as setas ou clique para trazer uma palavra ao ponteiro; clicar de novo (ou Enter) ativa. Sob reduced-motion assenta sem animar.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};