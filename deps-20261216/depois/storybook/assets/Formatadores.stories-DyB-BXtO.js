import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{du as t,i as n,n as r}from"./iframe-1GLSowdk.js";var i,a,o,s,c;function l(){return(l=e((()=>{n(),i=t(),a=`function Demo() {
  const [ref, size] = useSize();
  const linhas = [
    ["formatBytes(1536)", formatBytes(1536)],
    ["formatBytes(1023.99 * 1024)", formatBytes(1023.99 * 1024)],
    ["splitBytes(13.3e9)", splitBytes(13.3e9).join(" | ")],
    ["formatCount(1240)", formatCount(1240)],
    ["formatCount(2_500_000)", formatCount(2_500_000)],
    ["formatAge(Date.now() - 3 dias)", formatAge(Date.now() - 3 * 86400000)],
    ["formatElapsed(3725)", formatElapsed(3725)],
    ["baseName(caminho)", baseName("C:\\\\Users\\\\ana\\\\a.iso")],
  ];
  return (
    <Stack gap="lg" align="start">
      <table style={{ borderCollapse: "collapse", fontSize: "var(--sn-text-sm)" }}>
        <tbody>
          {linhas.map(([f, r]) => (
            <tr key={f}>
              <td style={{ padding: "var(--sn-space-1-5) var(--sn-space-4) var(--sn-space-1-5) 0", fontFamily: "var(--sn-font-mono)", color: "var(--sn-color-text-dim)" }}>{f}</td>
              <td style={{ fontFamily: "var(--sn-font-mono)", color: "var(--sn-color-gold)" }}>{r}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div
        ref={ref}
        style={{ resize: "both", overflow: "hidden", width: 240, height: 100, maxWidth: "100%", display: "grid", placeContent: "center", borderRadius: "var(--sn-radius)", border: "1px solid var(--sn-color-border)", background: "var(--sn-gradient-soft)" }}
      >
        <strong style={{ font: "700 var(--sn-text-lg) var(--sn-font-display)" }}>
          useSize: {size.width} × {size.height}
        </strong>
      </div>
    </Stack>
  );
}

render(<Demo />);
`,o={title:`Dados/Formatadores`,parameters:{sonido:{code:a},docs:{description:{component:`Utilitários pt-BR do faxina: formatBytes (base 1024, sem "1.024 KB"), splitBytes, formatCount, formatAge, formatElapsed e baseName. Mais o hook useSize, que mede um elemento com ResizeObserver.`}}}},s={render:()=>(0,i.jsx)(r,{code:a})},c=[`Exemplo`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...s.parameters?.docs?.source}}}})))()}l();export{s as Exemplo,c as __namedExportsOrder,o as default};