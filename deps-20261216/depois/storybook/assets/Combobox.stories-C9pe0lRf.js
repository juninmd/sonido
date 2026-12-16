import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,Qs as n,du as r,i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),t(),o=r(),s=`function Demo() {
  const [uf, setUf] = useState("sp");
  const estados = [
    { value: "ba", label: "Bahia", description: "Salvador" },
    { value: "mg", label: "Minas Gerais", description: "Belo Horizonte" },
    { value: "pa", label: "Pará", description: "Belém" },
    { value: "pr", label: "Paraná", description: "Curitiba" },
    { value: "rj", label: "Rio de Janeiro", description: "Rio de Janeiro" },
    { value: "sp", label: "São Paulo", description: "São Paulo" },
    { value: "df", label: "Distrito Federal", description: "Brasília", disabled: true },
  ];
  return (
    <div style={{ maxWidth: 320, minHeight: 340 }}>
      <Combobox label="Estado" options={estados} value={uf} onChange={setUf} clearable hint="Digite para: aparecem Pará e Paraná." />
    </div>
  );
}

render(<Demo />);
`,c={title:`Formulários/Combobox`,component:n,parameters:{sonido:{code:s},docs:{description:{component:`Campo com sugestões (padrão combobox ARIA 1.2). Filtra ignorando acento e caixa; setas navegam, Enter escolhe e Esc fecha.`}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};