import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ga as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  return (
    <HourlyForecast
      items={[
        { time: "Agora", condition: "clear", temp: 24 },
        { time: "19h", condition: "cloudy", temp: 22 },
        { time: "20h", condition: "rain", temp: 20, rain: 0.6, night: true },
        { time: "21h", condition: "storm", temp: 19, rain: 0.8, night: true },
        { time: "22h", condition: "drizzle", temp: 18, rain: 0.3, night: true },
        { time: "23h", condition: "fog", temp: 17, night: true },
        { time: "0h", condition: "clear", temp: 16, night: true },
      ]}
    />
  );
}

render(<Demo />);
`,c={title:`Widgets/HourlyForecast`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Linha de previsão por hora com ícones animados e chance de chuva a partir de 20%. Funciona dentro e fora de uma ilha.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};