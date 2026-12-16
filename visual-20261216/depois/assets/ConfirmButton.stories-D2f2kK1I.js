import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Vs as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [solid, setSolid] = useState(0);
  const [inline, setInline] = useState(0);
  return (
    <Stack gap="lg">
      <Stack direction="row">
        <ConfirmButton
          ask="Remover da biblioteca?"
          confirmLabel="Remover"
          onConfirm={() => setSolid(solid + 1)}
        >
          Remover jogo
        </ConfirmButton>
        <Text tone="dim" size="xs">
          {"Removidos: " + solid}
        </Text>
      </Stack>
      <Stack direction="row" gap="sm">
        <ConfirmButton
          appearance="inline"
          ask="parar a sincronização?"
          confirmLabel="sim, parar"
          onConfirm={() => setInline(inline + 1)}
          style={{
            background: "var(--sn-color-surface-hover)",
            color: "var(--sn-color-text)",
            padding: "0 var(--sn-space-3)",
            border: 0,
            borderRadius: "var(--sn-radius-sm)",
            minHeight: 32,
            font: "600 var(--sn-text-xs) / 1 var(--sn-font)",
          }}
        >
          parar
        </ConfirmButton>
        <Text tone="dim" size="xs">
          {"Paradas: " + inline}
        </Text>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Ações/ConfirmButton`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Ação destrutiva em dois passos, sem modal. Esc cancela, o foco vai para Cancelar e volta ao gatilho.\n\n`appearance="solid"` (padrão) usa o `Button` do Sonido. `appearance="inline"` é o original do canto-widget: o gatilho não tem estilo próprio (o `className`/`style` do consumidor manda) e a pergunta vira uma caixa compacta com duas ações de texto.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};