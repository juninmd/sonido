import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,jl as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),r(),o=a(),s=`const steps = [
  { maneuver: "right", distance: "312 m", street: "Rua Monsenhor Rosa" },
  { maneuver: "slight-left", distance: "1,2 km", street: "Av. Champagnat" },
  { maneuver: "straight", distance: "4 km", street: "Rod. Cândido Portinari" },
  { maneuver: "uturn", distance: "80 m", street: "Retorno" },
];

function Demo() {
  const [i, setI] = useState(0);
  return (
    <Stack style={{ maxWidth: 420 }}>
      <DirectionsCard {...steps[i]} arrival="12:08" remaining="6 min" />
      <div>
        <Button size="sm" variant="secondary" onClick={() => setI((i + 1) % steps.length)}>
          Próxima manobra
        </Button>
      </div>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Widgets/DirectionsCard`,component:n,parameters:{sonido:{code:s},docs:{description:{component:"Navegação passo a passo: seta da manobra no `ActivityIcon`, distância, rua e chegada. É anunciado por leitor de tela a cada manobra."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};