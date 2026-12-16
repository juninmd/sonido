import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Uc as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const W = [
  { label: "Seg", value: 2.5 },
  { label: "Ter", value: 1.2 },
  { label: "Qua", value: 3.8 },
  { label: "Qui", value: 0.6 },
  { label: "Sex", value: 4.4 },
  { label: "Sáb", value: 6.1 },
  { label: "Dom", value: 5.2 },
];
const G = [
  { label: "RPG", value: 132 },
  { label: "Aventura", value: 87 },
  { label: "Plataforma", value: 54 },
  { label: "Puzzle", value: 21 },
];
function Demo() {
  return (
    <Grid min="260px" gap="xl" align="end">
      <BarChart
        label="Horas jogadas por dia"
        data={W}
        height={150}
        format={(n) => n.toFixed(1) + "h"}
      />
      <BarChart
        label="Horas por gênero"
        orientation="bars"
        data={G}
        format={(n) => n + "h"}
      />
    </Grid>
  );
}

render(<Demo />);
`,c={title:`Dados/BarChart`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Gráfico de barras sem biblioteca: colunas ou barras horizontais em CSS, texto nítido e uma tabela oculta com os mesmos dados para leitores de tela.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};