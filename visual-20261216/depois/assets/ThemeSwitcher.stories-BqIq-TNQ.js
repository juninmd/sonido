import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Et as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [value, setValue] = useState("dark");
  useEffect(() => {
    setValue(document.documentElement.getAttribute("data-theme") || "dark");
  }, []);
  return (
    <Stack gap="md" style={{ minHeight: 330 }}>
      <Stack direction="row">
        <ThemeSwitcher value={value} onChange={setValue} />
        <Text tone="dim" size="xs">
          Abra e escolha: a nova cor lava a tela a partir do clique.
        </Text>
      </Stack>
      <Grid min="150px" gap="sm">
        {SONIDO_THEMES.map((x) => (
          <button
            type="button"
            key={x.id}
            onClick={() => {
              document.documentElement.setAttribute("data-theme", x.id);
              setValue(x.id);
            }}
            style={{
              display: "grid",
              gap: "var(--sn-space-1-5)",
              padding: "var(--sn-space-2-5)",
              borderRadius: "var(--sn-radius)",
              border:
                "1px solid " +
                (value === x.id ? "var(--sn-color-accent)" : "var(--sn-color-border)"),
              background: "var(--sn-color-surface)",
              color: "var(--sn-color-text)",
              font: "600 var(--sn-text-xs) var(--sn-font)",
              textAlign: "left",
              cursor: "pointer",
            }}
          >
            <span
              style={{
                display: "flex",
                height: 26,
                borderRadius: "var(--sn-radius-sm)",
                overflow: "hidden",
              }}
            >
              {x.swatch.map((c) => (
                <i key={c} style={{ flex: 1, background: c }} />
              ))}
            </span>
            {x.label}
          </button>
        ))}
      </Grid>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Temas/ThemeSwitcher`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Troca entre os 8 temas do Sonido (os do canto-widget inclusos). A cor nova "lava" a tela num círculo a partir do clique (ai-session-monitor); com reduced-motion troca na hora. Aplica `data-theme` no `<html>` por padrão.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};