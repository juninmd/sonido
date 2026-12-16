import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{hc as t,i as n,k as r,n as i,uu as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const T = [
  "Hades",
  "Celeste",
  "Inside",
  "Limbo",
  "Tunic",
  "Hollow Knight",
  "Cuphead",
  "Ori",
  "Fez",
  "Braid",
  "Journey",
  "Gris",
];
const notas = [
  { t: "Lição 1", d: "Saudações." },
  { t: "Lição 2", d: "Passado simples, com revisão de verbos irregulares e dez exercícios de tradução." },
  { t: "Lição 3", d: "Pedidos." },
];
function Demo() {
  return (
    <Stack gap="lg">
      <Carousel
        title="Jogados recentemente"
        icon={<Icon name="play" />}
        itemWidth={130}
        action={
          <Button variant="link" size="sm">
            Ver tudo
          </Button>
        }
      >
        {T.map((x) => (
          <Artwork key={x} title={x} />
        ))}
      </Carousel>
      <Carousel title="Alturas diferentes" rail="auto" itemWidth={200}>
        {notas.map((n) => (
          <Card key={n.t} padding="sm" surface="solid">
            <CardTitle>{n.t}</CardTitle>
            <CardBody>{n.d}</CardBody>
          </Card>
        ))}
      </Carousel>
      <Carousel title="Sem itens" emptyLabel="Nada na lista ainda." />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Superfícies/Carousel`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Faixa horizontal com scroll-snap. As setas rolam uma página e desabilitam nas pontas; o título ganha a barra de acento em gradiente e um `icon` opcional. `rail="auto"` alinha itens de alturas diferentes ao topo, e `emptyLabel` mostra um texto quando não há itens.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};