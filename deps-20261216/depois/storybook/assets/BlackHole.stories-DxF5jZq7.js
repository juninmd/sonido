import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Rc as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const [freed, setFreed] = useState(0);
  const engolir = () => {
    setFreed(null);
    setTimeout(() => setFreed(18.4 * 1024 ** 3), 1800);
  };
  return (
    <Stack style={{ maxWidth: 480 }}>
      <BlackHole freed={freed} />
      <Button variant="primary" size="sm" onClick={engolir} disabled={freed === null}>
        Engolir 18,4 GB
      </Button>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Movimento/BlackHole`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Buraco negro em canvas para ações destrutivas: gira rápido enquanto apaga (freed = null) e conta até o total no fim. Respeita a preferência de movimento.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};