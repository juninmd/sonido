import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Vl as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const D = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
const H = [];
for (let i = 0; i < 24; i++) H.push(String(i).padStart(2, "0"));
const data = D.map((_, d) =>
  H.map((_, h) => {
    const base = (h >= 18 && h <= 23 ? 6 : h >= 7 && h <= 9 ? 4 : 1) + (d >= 4 ? 3 : 0);
    return Math.max(0, Math.round(base + Math.sin(d * 3 + h) * 2));
  }),
);
function Demo() {
  return (
    <Heatmap
      data={data}
      rowLabels={D}
      colLabels={H}
      label="Ocorrências por dia e hora"
      format={(v) => v + " ocorrências"}
    />
  );
}

render(<Demo />);
`,c={title:`Dados/Heatmap`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Mapa de calor (franca-segura): cinco faixas de uma matiz por quantis, para um dia extremo não achatar a escala; células entram em cascata.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};