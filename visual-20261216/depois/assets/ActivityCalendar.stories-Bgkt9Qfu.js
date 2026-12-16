import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,uu as i,zl as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=i(),s=`function Demo() {
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const start = new Date(2026, 0, 1);
  const data = Array.from({ length: 365 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const value = Math.max(0, Math.round(3 + Math.sin(i / 5) * 2 + (i % 7 === 0 ? 4 : 0)));
    return { date: iso(d), value };
  });
  return (
    <ActivityCalendar
      start="2026-01-01"
      data={data}
      label="Ocorrências por dia em 2026"
      onSelect={() => {}}
    />
  );
}

render(<Demo />);
`,c={title:`Dados/ActivityCalendar`,component:a,parameters:{sonido:{code:s},docs:{description:{component:`Um ano em dias: 53 semanas em colunas e sete dias em linhas, com cinco faixas por quantil. As setas andam um dia ou uma semana e cada célula anuncia data, valor e detalhe.`}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};