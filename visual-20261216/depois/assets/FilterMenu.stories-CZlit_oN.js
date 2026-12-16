import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Co as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [filters, setFilters] = useState({ etapa: ["novo"] });
  const groups = [
    {
      id: "etapa",
      label: "Etapa",
      options: [
        { id: "novo", label: "Lead novo" },
        { id: "qualificado", label: "Qualificado" },
        { id: "ganho", label: "Ganho" },
      ],
    },
    {
      id: "tamanho",
      label: "Tamanho da conta",
      chipPrefix: "Conta: ",
      options: [
        { id: "pequena", label: "Até R$ 5 mil" },
        { id: "media", label: "R$ 5 a 50 mil" },
        { id: "grande", label: "Acima de R$ 50 mil" },
      ],
    },
    {
      id: "regiao",
      label: "Região",
      options: [
        { id: "sul", label: "Sul" },
        { id: "sudeste", label: "Sudeste" },
        { id: "nordeste", label: "Nordeste" },
      ],
    },
  ];
  return <FilterMenu groups={groups} value={filters} onChange={setFilters} defaultOpen={["etapa", "tamanho"]} />;
}

render(<Demo />);
`,c={title:`Formulários/FilterMenu`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Filtros agrupados com escolhas removíveis no topo, grupos recolhíveis e limpar tudo. O painel tem um foco só de tabulação: as setas andam pelas linhas, Espaço seleciona, seta para a direita abre o grupo e para a esquerda volta ao cabeçalho. Para uma escolha única de lista curta, use `Select` ou `SegmentedControl`."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};