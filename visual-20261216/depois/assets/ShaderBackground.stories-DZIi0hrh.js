import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{er as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [variant, setVariant] = useState("aurora");
  return (
    <Stack gap="md">
    <div
      style={{
        position: "relative",
        height: 260,
        display: "grid",
        placeItems: "center",
        overflow: "hidden",
        borderRadius: 16,
        border: "1px solid var(--sn-color-border-soft)",
        background: "var(--sn-color-bg)",
      }}
    >
        <ShaderBackground variant={variant} />
        <Text weight="strong" style={{ position: "relative" }}>
          Conteúdo sobre o fundo
        </Text>
      </div>
      <SegmentedControl
        label="Efeito"
        options={[
          { value: "aurora", label: "Aurora" },
          { value: "waves", label: "Ondas" },
          { value: "plasma", label: "Plasma" },
        ]}
        value={variant}
        onChange={setVariant}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Superfícies/ShaderBackground`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Fundo animado em WebGL com as cores do tema: aurora, ondas ou plasma. Pausa fora da tela, vira quadro parado com movimento reduzido e degradê onde não há WebGL.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};