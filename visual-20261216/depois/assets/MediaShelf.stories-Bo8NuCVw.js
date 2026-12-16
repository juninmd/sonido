import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Xi as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const filmes = [
  "Horizonte Vermelho",
  "Duas Luas",
  "O Mapa Invertido",
  "Maré Alta",
  "Arquivo Morto",
  "Cidade Nula",
  "Sol de Inverno",
  "Rota 9",
];
function Demo() {
  return (
    <Stack gap="lg">
      <MediaShelf
        title="Continuar assistindo"
        action={<Button variant="link" size="sm">Ver tudo</Button>}
        itemWidth={148}
      >
        {filmes.map((f) => (
          <PosterCard key={f} title={f} onOpen={() => {}} meta="T2 · Ep 5" progress={0.35} />
        ))}
      </MediaShelf>
      <MediaShelf title="Carregando" loading skeletonCount={5} itemWidth={148} />
      <MediaShelf
        title="Sem itens"
        empty
        emptyTitle="Nada por aqui"
        emptyDescription="Marque um título como assistindo para ele aparecer."
        itemWidth={148}
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Superfícies/MediaShelf`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'O `Carousel` com os quatro estados de uma região de dados: esqueletos no formato do pôster ao carregar, erro com "tentar de novo", vazio com ação e o conteúdo pronto. Para qualquer prateleira que vem da rede.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};