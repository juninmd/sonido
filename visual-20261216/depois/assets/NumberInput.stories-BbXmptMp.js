import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Mi as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [qtd, setQtd] = useState(2);
  const [preco, setPreco] = useState(49.9);
  return (
    <Stack gap="lg" style={{ maxWidth: 240 }}>
      <NumberInput label="Quantidade" value={qtd} onChange={setQtd} min={1} max={10} />
      <NumberInput label="Preço" value={preco} onChange={setPreco} min={0} step={0.5} format={{ style: "currency", currency: "BRL" }} />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/NumberInput`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Campo numérico com − e + (spinbutton ARIA). Entende vírgula decimal e formata no locale, inclusive moeda.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};