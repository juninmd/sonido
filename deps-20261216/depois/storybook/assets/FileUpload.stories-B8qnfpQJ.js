import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Oo as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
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
`,c={title:`Formulários/FileUpload`,component:n,parameters:{sonido:{code:s},docs:{description:{component:"Área de soltar arquivos sobre o input de arquivo nativo. Recusa arquivos acima de `maxSize` com aviso."}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};