import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,co as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  return (
    <Globe
      label="Centros de distribuição"
      markers={[
        { label: "São Paulo", lat: -23.5, lng: -46.6 },
        { label: "Recife", lat: -8, lng: -34.9 },
        { label: "Lisboa", lat: 38.7, lng: -9.1 },
        { label: "Nova York", lat: 40.7, lng: -74 },
      ]}
      arcs={[
        [0, 1],
        [0, 2],
        [0, 3],
      ]}
    />
  );
}

render(<Demo />);
`,c={title:`Dados/Globe`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Globo de pontos com marcadores e arcos. Gira arrastando, com as setas ou escolhendo um marcador.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};