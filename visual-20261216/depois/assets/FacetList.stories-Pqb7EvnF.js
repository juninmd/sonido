import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Fo as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const plataformas = [
  { id: "ps2", label: "PlayStation 2", count: 42, color: "#2f4ea1" },
  { id: "snes", label: "Super Nintendo", count: 31, color: "#7b5ea7" },
  { id: "gc", label: "GameCube", count: 18, color: "#5b4b9a" },
  { id: "gba", label: "Game Boy Advance", count: 15, color: "#4b3f8f" },
  { id: "md", label: "Mega Drive", count: 12, color: "#1f1f1f" },
  { id: "n64", label: "Nintendo 64", count: 9, color: "#2f8f4b" },
  { id: "psp", label: "PSP", count: 7, color: "#333a4a" },
  { id: "pc", label: "PC", count: 120, color: "#3b6ea5" },
  { id: "dc", label: "Dreamcast", count: 4, color: "#e06b2f" },
];

function Demo() {
  const [value, setValue] = useState(null);
  return (
    <FacetList title="Plataformas" facets={plataformas} value={value} onChange={setValue} />
  );
}

render(<Demo />);
`,c={title:`Dados/FacetList`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Filtro de escolha única com miniatura e contagem. Clicar de novo limpa. Com mais de `searchMin` linhas ganha busca sem acento."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};