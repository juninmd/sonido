import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Sr as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const faixas = ["Brisa de março", "Vidro fosco", "Ladeira", "Ondas de rádio", "Céu de Olinda", "Coral", "Violeta", "Maré baixa", "Sereno", "Aurora", "Cais", "Fim de tarde"];

function Demo() {
  return (
    <Surface depth="recessed" padding="none" style={{ maxWidth: 420 }}>
      <ScrollArea label="Fila de reprodução" maxHeight={220}>
        <Stack as="ol" gap="none" style={{ listStyle: "none", margin: 0, padding: "var(--sn-space-3)" }}>
          {faixas.map((f, i) => (
            <Stack as="li" key={f} direction="row" justify="between" wrap={false} style={{ padding: "var(--sn-space-2) var(--sn-space-1)" }}>
              <Text>{\`\${i + 1}. \${f}\`}</Text>
              <Text tone="faint">{\`\${2 + (i % 3)}:\${String((7 * i) % 60).padStart(2, "0")}\`}</Text>
            </Stack>
          ))}
        </Stack>
      </ScrollArea>
    </Surface>
  );
}

render(<Demo />);
`,c={title:`Layout/ScrollArea`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Rolagem nativa com barra fina de vidro que só aparece no hover, no foco e enquanto rola. A área recebe foco de teclado e precisa de `label`."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};