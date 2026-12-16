import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,ji as i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [value, setValue] = useState(1284530);
  return (
    <Stack>
      <div style={{ font: "800 var(--sn-text-display) / 1 var(--sn-font-display)" }}>
        <Odometer value={value} />
      </div>
      <Stack direction="row">
        <Button
          size="sm"
          onClick={() => {
            setValue(value + Math.round(Math.random() * 90000));
          }}
        >
          + votos
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setValue(Math.round(Math.random() * 9999999));
          }}
        >
          Aleatório
        </Button>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Dados/Odometer`,component:i,parameters:{sonido:{code:s},docs:{description:{component:`Odômetro do eleicoes-radar: cada dígito é uma coluna 0–9 que rola até o valor novo. O leitor de tela recebe o número inteiro.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};