import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,mt as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const [maximized, setMaximized] = useState(false);
  const [log, setLog] = useState("Nenhuma ação ainda.");
  return (
    <Stack>
      <TitleBar
        title="Games Gallery"
        icon={<Icon name="grid" />}
        maximized={maximized}
        onMinimize={() => setLog("Minimizar")}
        onToggleMaximize={() => setMaximized((m) => !m)}
        onClose={() => setLog("Fechar")}
      />
      <Text tone="dim">Última ação: {log}</Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Layout/TitleBar`,component:r,parameters:{sonido:{code:s},docs:{description:{component:"Barra de título para janela sem moldura nativa (Tauri, Electron). Tudo chega por callbacks; `onResizeStart` liga as 8 bordas de redimensionar."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};