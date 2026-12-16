import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,uu as i,xa as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=i(),s=`function Demo() {
  const rows = Array.from({ length: 9 }, (_, i) => "Pedido #" + (1040 + i) + " · Café especial 250 g · pago via Pix");
  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <Stack gap="sm">
        {rows.map((row, i) => (
          <Stack key={row} direction="row" gap="sm" align="center">
            <span
              style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                background: i % 3 === 0 ? "var(--sn-color-accent)" : "var(--sn-color-accent-2)",
              }}
            />
            <Text>{row}</Text>
          </Stack>
        ))}
      </Stack>
      <LiquidGlass style={{ position: "absolute", left: 16, right: 16, top: 90, padding: "var(--sn-space-4)" }}>
        <Stack direction="row" gap="sm" justify="between" align="center" wrap>
          <Text weight="strong">9 pedidos hoje</Text>
          <Button size="sm">Exportar</Button>
        </Stack>
      </LiquidGlass>
    </div>
  );
}

render(<Demo />);
`,c={title:`Superfícies/LiquidGlass`,component:a,parameters:{sonido:{code:s},docs:{description:{component:`Vidro que curva o fundo nas bordas. Refração no Chromium, vidro fosco nos demais, opaco com transparência reduzida.`}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};