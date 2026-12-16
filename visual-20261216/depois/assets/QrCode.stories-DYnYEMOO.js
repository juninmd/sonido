import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Qr as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [text, setText] = useState("https://juninmd.github.io/sonido/");
  return (
    <Stack gap="md" align="start">
      <QrCode value={text} label="Abrir a documentação" />
      <TextField label="Conteúdo" value={text} maxLength={200} onChange={(e) => setText(e.target.value)} />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Exibição/QrCode`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`QR Code em SVG sem dependência, para link ou Pix copia e cola.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};