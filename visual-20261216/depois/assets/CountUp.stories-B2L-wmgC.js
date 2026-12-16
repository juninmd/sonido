import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ds as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [value, setValue] = useState(1248);
  return (
    <Stack direction="row" gap="xl">
      <div
        style={{ font: "800 var(--sn-text-display) / 1 var(--sn-font-display)", letterSpacing: "-0.03em" }}
      >
        <CountUp value={value} />
      </div>
      <Button
        variant="secondary"
        size="sm"
        onClick={() => {
          setValue(Math.round(Math.random() * 5000));
        }}
      >
        Sortear
      </Button>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Dados/CountUp`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Número que anima até o valor com easeOutExpo; instantâneo com reduced-motion. Formata com Intl (pt-BR por padrão).`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};