import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,ns as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [files, setFiles] = useState([]);
  return (
    <Stack>
      <Text>Arraste imagens para qualquer lugar da página.</Text>
      <Text tone="dim">{files.length ? files.map((f) => f.name).join(", ") : "Nada solto ainda."}</Text>
      <DropOverlay
        accept={["image/*"]}
        hint="A imagem vira a capa do jogo aberto."
        icon={<Icon name="star" />}
        onDrop={setFiles}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Dados/DropOverlay`,component:a,parameters:{sonido:{code:s},docs:{description:{component:'Camada de "solte aqui" na janela inteira. Filtra por `accept`; `active` controla por fora quando o drop é nativo (Tauri). Mantenha um `FileUpload` como caminho por teclado.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};