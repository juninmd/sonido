import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  return (
    <Terminal
      label="Instalação"
      copyable
      lines={[
        { kind: "command", text: "npm install @juninmd/sonido" },
        { text: "added 1 package in 2s" },
        { kind: "command", text: "npx sonido lint src" },
        { kind: "error", text: "src/App.tsx: botão sem type" },
      ]}
    />
  );
}

render(<Demo />);
`,c={title:`Exibição/Terminal`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Saída de terminal com os comandos separados da resposta.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};