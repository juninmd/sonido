import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,du as n,i as r,lu as i,n as a}from"./iframe-1GLSowdk.js";var o,s,c,l,u;function d(){return(d=e((()=>{r(),t(),o=n(),s=`function Demo() {
  const [last, setLast] = useState("a aberta");
  return (
    <Stack>
    <Accordion
      defaultOpen={["a"]}
      onToggle={(key, open) => {
        setLast(key + (open ? " aberta" : " fechada"));
      }}
      items={[
        {
          key: "a",
          title: "Como sincronizo a Steam?",
          content: "Em Ajustes, conecte sua conta e escolha as bibliotecas.",
        },
        {
          key: "b",
          title: "Posso usar offline?",
          content: "Sim. A biblioteca fica em cache e sincroniza ao voltar.",
        },
        {
          key: "c",
          title: "Quais temas existem?",
          content:
            "Oito: Grafite, Alvorada, Hueco Mundo, Canto, Orvalho, Drácula, Glass e Aurora.",
        },
      ]}
    />
    <span aria-live="polite">Última: {last}</span>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Superfícies/Accordion`,component:i,parameters:{sonido:{code:s},docs:{description:{component:"Seções que abrem com `grid-template-rows` 0fr→1fr, sem medir altura. `multiple` permite várias abertas; `onToggle(key, open)` avisa cada clique; `headingAs` escolhe o nível do título (h3 por padrão)."}}}},l={render:()=>(0,o.jsx)(a,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ render: () => <LiveExample code={code} /> }`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};