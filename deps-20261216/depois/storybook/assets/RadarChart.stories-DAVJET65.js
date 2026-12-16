import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Yr as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{i(),t(),o=r(),s=`function Demo() {
  return (
    <RadarChart
      label="Notas da aula de conversa"
      showValues
      max={100}
      data={[
        { label: "Fluência", value: 82 },
        { label: "Vocabulário", value: 68 },
        { label: "Precisão", value: 54 },
        { label: "Interação", value: 76 },
      ]}
    />
  );
}

render(<Demo />);
`,c={title:`Dados/RadarChart`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Radar de 3 a 8 eixos em SVG puro: grade, eixos, área da série e rótulos. Sempre inclui uma tabela acessível com os valores.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u={render:()=>(0,o.jsx)(n,{label:`Habilidades`,size:340,showValues:!0,data:[{label:`Escuta`,value:90},{label:`Fala`,value:62},{label:`Leitura`,value:84},{label:`Escrita`,value:71},{label:`Gramática`,value:58}]})},d={render:()=>(0,o.jsx)(n,{label:`Habilidades`,size:340,data:[],error:`Não deu para carregar as notas.`,onRetry:()=>{}})},f={render:()=>(0,o.jsx)(n,{label:`Habilidades`,size:340,data:[],loading:!0})},p={render:()=>(0,o.jsx)(n,{label:`Habilidades`,size:340,data:[],emptyTitle:`Nenhuma nota ainda`})},m=[`Exemplo`,`ComValores`,`Erro`,`Carregando`,`Vazio`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <RadarChart
      label="Habilidades"
      size={340}
      showValues
      data={[
        { label: "Escuta", value: 90 },
        { label: "Fala", value: 62 },
        { label: "Leitura", value: 84 },
        { label: "Escrita", value: 71 },
        { label: "Gramática", value: 58 },
      ]}
    />
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <RadarChart label="Habilidades" size={340} data={[]} error="Não deu para carregar as notas." onRetry={() => {}} />
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <RadarChart label="Habilidades" size={340} data={[]} loading />,
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <RadarChart label="Habilidades" size={340} data={[]} emptyTitle="Nenhuma nota ainda" />,
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as Carregando,u as ComValores,d as Erro,l as Exemplo,p as Vazio,m as __namedExportsOrder,c as default};