import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Va as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const art = (a, b) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><defs><linearGradient id="g" x2="1" y2="1">' +
      '<stop stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs>' +
      '<rect width="600" height="400" fill="url(#g)"/><circle cx="430" cy="130" r="70" fill="white" opacity="0.7"/>' +
      '<path d="M0 400 220 200 360 330 450 250 600 400Z" fill="black" opacity="0.35"/></svg>',
  );

function Demo() {
  const [png, setPng] = useState("");
  return (
    <Stack gap="md">
      <ImageCropper src={art("#315c8c", "#b0436e")} onCrop={setPng} />
      {png && <Avatar name="Recorte" src={png} size={64} />}
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/ImageCropper`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Recorte quadrado para foto de perfil: arraste ou use as setas para mover e o controle para aproximar.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};