import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$r as t,A as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),n(),o=r(),s=`function Demo() {
  const [text, setText] = useState("https://juninmd.github.io/sonido/");
  return (
    <Stack gap="md" align="start">
      <QrCode value={text} label="Abrir a documentação" />
      <TextField label="Conteúdo" value={text} maxLength={200} onChange={(e) => setText(e.target.value)} />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Exibição/QrCode`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`QR Code em SVG sem dependência, para link ou Pix copia e cola.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};