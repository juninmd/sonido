import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Za as t,i as n,k as r,n as i,uu as a}from"./iframe-BOvOOjbQ.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const destaques = [
  { titulo: "Outer Wilds Echoes of the Eye", cor: "%23b5651d" },
  { titulo: "Hades II", cor: "%23612b8a" },
  { titulo: "Celeste", cor: "%231f6f8b" },
];
function Demo() {
  const [slide, setSlide] = useState(0);
  const [collapsible, setCollapsible] = useState(false);
  const atual = destaques[slide];
  return (
    <Stack gap="lg">
      <Switch checked={collapsible} onChange={setCollapsible} label="Recolher ao rolar" />
      <Hero
        key={slide}
        collapsible={collapsible}
        title={atual.titulo}
        backdrop={\`data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='4' height='4'><rect width='4' height='4' fill='\${atual.cor}'/></svg>\`}
        ambient
        slides={destaques.length}
        slideIndex={slide}
        onSlideChange={setSlide}
        arrows
        poster={<Artwork title={atual.titulo} />}
        meta={<span>Destaque {slide + 1} de {destaques.length}</span>}
        actions={
          <Button press size="lg" iconStart={<Icon name="play" />}>
            Continuar
          </Button>
        }
        aside={
          <ProgressRing value={0.68} size={140} thickness={10} label="Progresso">
            68%
          </ProgressRing>
        }
      >
        Um laço temporal de 22 minutos e um sistema solar inteiro para entender.
      </Hero>
      {collapsible && <div style={{ height: 900 }} />}
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Superfícies/Hero`,component:t,parameters:{sonido:{code:s},docs:{description:{component:"Destaque do topo da página: manchete em largura total com palavras que sobem em sequência, metadados, ações e um `aside` (capa ou anel). Sem `backdrop`, usa as cores de ambiente do tema. `poster` fica ao lado do título e `children` sob os metadados (ex.: sinopse). `slides` (com `slideIndex` e `onSlideChange`) mostra a paginação por pontos de 24px com alvo de 44px e `aria-current` no ativo; `arrows` põe setas nas pontas e `dots={false}` as esconde. `ambient` acende um halo a partir do `backdrop`. `collapsible` deixa o hero sticky e encolhendo com o scroll até sobrar uma faixa de `collapsedHeight` px (padrão 132), com o progresso em `--sn-hero-p`, a classe `sn-hero--collapsed` no fim e `stickyOffset` para descontar a barra do app; com movimento reduzido, só fica sticky."}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};