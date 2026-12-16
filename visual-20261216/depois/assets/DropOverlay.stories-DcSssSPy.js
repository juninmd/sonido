import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,ts as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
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
`,c={title:`Dados/DropOverlay`,component:i,parameters:{sonido:{code:s},docs:{description:{component:'Camada de "solte aqui" na janela inteira. Filtra por `accept`; `active` controla por fora quando o drop é nativo (Tauri). Mantenha um `FileUpload` como caminho por teclado.'}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};