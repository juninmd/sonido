import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,n as i,vs as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [data, setData] = useState(null);
  return (
    <div style={{ maxWidth: 280, minHeight: 420 }}>
      <DatePicker label="Data da entrega" value={data} onChange={setData} min={new Date()} hint="Só datas a partir de hoje." />
    </div>
  );
}

render(<Demo />);
`,c={title:`Formulários/DatePicker`,component:a,parameters:{sonido:{code:s},docs:{description:{component:"Campo de data que abre um `Calendar` num `Popover`. Formata no locale do provider."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};