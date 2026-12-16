import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Z as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`const GB = 1024 ** 3;
const disco = {
  name: "C:",
  children: [
    {
      name: "Users",
      children: [
        { name: "Downloads", children: [{ name: "iso", value: 18 * GB }, { name: "vídeos", value: 9.4 * GB }] },
        { name: "AppData", children: [{ name: "npm-cache", value: 7.8 * GB }, { name: "Temp", value: 5.5 * GB }] },
        { name: "Projetos", children: [{ name: "node_modules", value: 14.2 * GB }, { name: "target", value: 8.6 * GB }] },
        { name: "Fotos", value: 22 * GB },
      ],
    },
    { name: "Windows", children: [{ name: "WinSxS", value: 11 * GB }, { name: "System32", value: 6 * GB }] },
    { name: "Program Files", children: [{ name: "Steam", value: 48 * GB }, { name: "Adobe", value: 9 * GB }] },
    { name: "pagefile.sys", value: 16 * GB },
  ],
};

function Demo() {
  return <Treemap data={disco} label="Uso do disco C:" height={300} />;
}

render(<Demo />);
`,c={title:`Dados/Treemap`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Mapa de blocos proporcional ao tamanho, vindo do faxina. Clique ou Enter abre a pasta, setas andam pelos vizinhos e Backspace volta. O layout é squarified, sem d3.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};