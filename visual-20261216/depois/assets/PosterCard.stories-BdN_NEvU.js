import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gi as t,i as n,k as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`const filmes = [
  { titulo: "Horizonte Vermelho", ano: 2026, nota: 8.4 },
  { titulo: "Duas Luas", ano: 2025, nota: 7.9 },
  { titulo: "O Mapa Invertido", ano: 2024, nota: 9.1 },
  { titulo: "Maré Alta", ano: 2023, nota: 7.2 },
];
function Demo() {
  const [marcados, setMarcados] = useState({});
  return (
    <Stack gap="lg">
      <Grid min="156px" max={4} gap="md">
        {filmes.map((f, i) => (
          <PosterCard
            key={f.titulo}
            title={f.titulo}
            meta={\`\${f.ano} · Filme\`}
            score={f.nota}
            progress={i === 0 ? 0.42 : undefined}
            progressLabel={i === 0 ? "42% assistido" : undefined}
            badge={i === 1 ? "Novo" : undefined}
            watched={i === 3}
            watchedLabel="Assistido"
            onOpen={() => {}}
          />
        ))}
      </Grid>
      <Grid min="156px" max={4} gap="md">
        {filmes.map((f, i) => (
          <PosterCard
            key={f.titulo}
            title={f.titulo}
            meta={\`Top \${i + 1} da semana\`}
            rank={i + 1}
            href="#filme"
            actions={
              <Button size="sm" variant="secondary">
                Marcar visto
              </Button>
            }
          />
        ))}
      </Grid>
      <Grid min="156px" max={4} gap="md">
        {filmes.map((f) => (
          <PosterCard
            key={f.titulo}
            title={f.titulo}
            meta={\`\${f.ano} · Filme\`}
            selectable
            selected={!!marcados[f.titulo]}
            onSelectedChange={(v) => setMarcados({ ...marcados, [f.titulo]: v })}
          />
        ))}
      </Grid>
      <PosterCard
        title="Horizonte Vermelho"
        meta="T2 · E4 · faltam 18 min"
        ratio="wide"
        progress={0.6}
        progressLabel="60% assistido"
        onOpen={() => {}}
        actions={
          <Button size="sm" variant="ghost">
            Remover
          </Button>
        }
      />
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Superfícies/PosterCard`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Cartão de mídia para prateleiras e grades: arte 2:3 (ou 16:9 com `ratio="wide"`) com selo, nota, barra de progresso e número de ranking (`rank`, 1 a 10), mais nome e fatos. Vira link com `href`, botão com `onOpen` ou item marcável com `selectable` (caixa nativa no canto, `selected` e `onSelectedChange`). `actions` põe botões sob a capa, sempre visíveis; eles não ficam dentro do link. `watched` esmaece a arte e anuncia o estado.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};