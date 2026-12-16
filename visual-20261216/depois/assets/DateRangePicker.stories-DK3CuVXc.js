import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{hs as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [periodo, setPeriodo] = useState({ start: null, end: null });
  return (
    <div style={{ maxWidth: 320, minHeight: 520 }}>
      <DateRangePicker label="Período" value={periodo} onChange={setPeriodo} hint="Atalhos terminam hoje." />
    </div>
  );
}

render(<Demo />);
`,c={title:`Formulários/DateRangePicker`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Campo de período: `Calendar` em modo intervalo (`range` e `onRangeChange`) num `Popover`, com atalhos "Últimos N dias". O 1º clique define o início, o 2º o fim; se vier antes, os dois se invertem.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};