import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Cs as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [variant, setVariant] = useState("comet");
  return (
    <Stack gap="md">
      <div
        style={{
          position: "relative",
          height: 240,
          display: "grid",
          placeItems: "center",
          borderRadius: 16,
          border: "1px solid var(--sn-color-border-soft)",
          background: "var(--sn-color-surface)",
        }}
      >
        <CursorTrail variant={variant} />
        <Text weight="strong">Mexa o mouse aqui</Text>
      </div>
      <SegmentedControl
        label="Efeito"
        options={[
          { value: "comet", label: "Cometa" },
          { value: "sparks", label: "Faíscas" },
          { value: "ring", label: "Anel" },
        ]}
        value={variant}
        onChange={setVariant}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Movimento/CursorTrail`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Efeito decorativo que acompanha o mouse dentro de uma área: cometa, faíscas ou anel. Some no toque e com movimento reduzido.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};