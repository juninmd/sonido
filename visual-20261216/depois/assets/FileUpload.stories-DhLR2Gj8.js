import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Do as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [files, setFiles] = useState([
    new File(["x".repeat(182000)], "nota-fiscal-novembro.pdf"),
    new File(["x".repeat(48000)], "comprovante.png"),
  ]);
  return (
    <div style={{ maxWidth: 420 }}>
      <FileUpload label="Comprovantes" files={files} onChange={setFiles} accept="image/*,.pdf" maxSize={5 * 1024 * 1024} hint="PDF ou imagem, até 5 MB." />
    </div>
  );
}

render(<Demo />);
`,c={title:`Formulários/FileUpload`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Área de soltar arquivos sobre o input de arquivo nativo. Recusa arquivos acima de `maxSize` com aviso."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};