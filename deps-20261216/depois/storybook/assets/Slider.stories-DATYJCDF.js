import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,El as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const [value, setValue] = useState(70);
  const [value2, setValue2] = useState(2);
  const [faixa, setFaixa] = useState([20, 70]);
  return (
    <Stack style={{ maxWidth: 420 }}>
      <Slider
        label="Volume"
        value={value}
        onChange={setValue}
        format={(n) => n + "%"}
      />
      <Slider
        label="Velocidade"
        value={value2}
        onChange={setValue2}
        min={0.5}
        max={3}
        step={0.25}
        format={(n) => n + "×"}
      />
      <Slider
        label="Faixa de preço"
        value={faixa}
        onChange={setFaixa}
        min={0}
        max={100}
        step={5}
        format={(n) => "R$ " + n}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Formulários/Slider`,component:n,parameters:{sonido:{code:s},docs:{description:{component:"Faixa nativa com trilho preenchido pelo gradiente de assinatura e o valor formatado ao lado. Com `value` em array (`[inicio, fim]`) vira uma faixa de dois polegares, com o trecho entre eles preenchido."}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};