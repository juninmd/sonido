import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Da as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const horas = [30, 42, 38, 55, 61, 48, 72, 88, 100, 80, 58, 40];

function Demo() {
  return (
    <Surface padding="none" style={{ maxWidth: 520 }}>
      <Lens zoom={2} initial={{ x: 330, y: 100 }}>
        <Stack gap="sm" style={{ padding: "var(--sn-space-4)" }}>
          <Text weight="strong">Ouvintes por hora</Text>
          <Text size="xs" tone="dim">Pico às 21h, com 4,8 mil sessões simultâneas.</Text>
          <BarChart label="Ouvintes por hora" data={horas.map((v, i) => ({ label: \`\${12 + i}h\`, value: v }))} height={120} />
        </Stack>
      </Lens>
    </Surface>
  );
}

render(<Demo />);
`,c={title:`Dados/Lens`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Lupa arrastável com aro de vidro para inspecionar gráficos densos e mapas. Setas movem (Shift acelera), + e − mudam o zoom. A cópia ampliada fica oculta para leitor de tela.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};