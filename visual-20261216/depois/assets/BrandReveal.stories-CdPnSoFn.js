import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,jc as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),r(),o=a(),s=`function Demo() {
  const [vez, setVez] = useState(0);
  return (
    <Stack align="center">
      <BrandReveal label="Sonido" mark="S" playKey={vez} />
      <Button size="sm" onClick={() => setVez((v) => v + 1)}>Tocar de novo</Button>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Movimento/BrandReveal`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Abertura de marca: uma bolha de vidro incha, vira ladrilho e revela a marca. Com movimento reduzido mostra o estado final na hora. Use em splash e primeira abertura.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};