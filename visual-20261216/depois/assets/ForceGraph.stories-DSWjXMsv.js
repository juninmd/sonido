import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{_o as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [last, setLast] = React.useState("—");
  const nodes = [
    { id: "a", label: "Banco central mantém a Selic", group: "Economia" },
    { id: "b", label: "Dólar fecha em queda", group: "Economia" },
    { id: "c", label: "Bolsa renova máxima", group: "Economia" },
    { id: "d", label: "Seleção convoca elenco", group: "Esporte" },
    { id: "e", label: "Final da Copa tem recorde", group: "Esporte" },
    { id: "f", label: "Nova IA gera vídeo", group: "Tecnologia" },
  ];
  const edges = [
    { source: "a", target: "b", weight: 0.8 }, { source: "b", target: "c", weight: 0.6 },
    { source: "d", target: "e", weight: 0.9 }, { source: "a", target: "c", weight: 0.4 },
  ];
  return (
    <Stack gap="sm">
      <ForceGraph label="Correlação entre notícias" nodes={nodes} edges={edges} height={320} onNodeClick={(n) => setLast(n.label)} />
      <Text>Último clique: {last}</Text>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Dados/ForceGraph`,component:t,parameters:{sonido:{code:s},docs:{description:{component:`Grafo de força em canvas, sem dependências. Nós agrupados por cor, arestas pesadas puxam os nós para perto; passe o mouse para ver o rótulo. Uma lista oculta dá acesso por teclado.`}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};