import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ta as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const mk = (n) => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="hsl(' + n * 70 + ',60%,45%)"/><text x="400" y="270" font-size="80" fill="white" text-anchor="middle">' + n + "</text></svg>";
    return { url: "data:image/svg+xml;utf8," + encodeURIComponent(svg), alt: "Imagem " + n, credit: "Sonido" };
  };
  const images = [1, 2, 3, 4].map(mk);
  return <ImageGallery images={images} label="Galeria de exemplo" />;
}

render(<Demo />);
`,c={title:`Superfícies/Lightbox`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Visualizador de imagens em tela cheia (Lightbox) e a faixa de miniaturas que o abre (ImageGallery). Setas e deslize navegam; Esc fecha só o visualizador.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};