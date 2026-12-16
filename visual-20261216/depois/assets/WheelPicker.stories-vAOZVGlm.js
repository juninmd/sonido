import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{M as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const horas = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
const minutos = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, "0"));

function Demo() {
  const [valor, setValor] = useState(["21", "30"]);
  return (
    <Stack align="center">
      <WheelPicker
        label="Horário do lembrete"
        columns={[{ label: "Hora", options: horas }, { label: "Minuto", options: minutos }]}
        value={valor}
        onChange={setValor}
        separator=":"
      />
      <Text size="xs" tone="dim">Lembrete às {valor.join(":")}</Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/WheelPicker`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Roda de seleção com scroll-snap nativo: rola com dedo, roda do mouse ou trackpad. Cada coluna é um listbox com setas, PgUp/PgDn, Home/End e busca ao digitar.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};