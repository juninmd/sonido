import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,pc as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=a(),s=`const capa = (
  <div style={{ boxSizing: "border-box", display: "grid", placeItems: "end start", height: "100%", padding: "var(--sn-space-3)", background: "linear-gradient(160deg, #3b2f8f, #0e0b26)", color: "#fff", fontWeight: 800 }}>
    Aurora Drift
  </div>
);
const verso = (
  <div style={{ boxSizing: "border-box", height: "100%", padding: "var(--sn-space-3)", background: "#14112e", color: "#cfc9ff", fontSize: "var(--sn-text-xs)" }}>
    Corrida · 1–4 jogadores
  </div>
);
const lombada = (
  <div style={{ height: "100%", writingMode: "vertical-rl", display: "grid", placeItems: "center", background: "#2a2170", color: "#fff", fontSize: "var(--sn-text-xs)", fontWeight: 700 }}>
    Aurora Drift
  </div>
);

function Demo() {
  return (
    <Stack direction="row" gap="xl" wrap>
      <Case3D label="Caixa de Aurora Drift" front={capa} back={verso} spine={lombada} tint="#2a2170" interactive />
      <Case3D label="Caixa de Aurora Drift, aberta de lado" front={capa} spine={lombada} tint="#2a2170" defaultAngle={60} width={120} height={120} depth={14} />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Movimento/Case3D`,component:i,parameters:{sonido:{code:s},docs:{description:{component:"Caixa 3D em CSS com capa, contracapa e lombada. Com `interactive`, gira arrastando ou com as setas (é um slider de 0 a 359°); com movimento reduzido, troca de ângulo sem animação."}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};