import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Yl as t,i as n,k as r,n as i,uu as a}from"./iframe-BsjQOUaX.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),r(),o=a(),s=`function Demo() {
  const [loading, setLoading] = useState(false);
  return (
    <Stack>
      <Stack direction="row">
        <Button>Salvar</Button>
        <Button variant="secondary">Cancelar</Button>
        <Button variant="ghost">Ver mais</Button>
        <Button variant="danger">Excluir</Button>
        <Button variant="link">Detalhes</Button>
        <Button
          variant="secondary"
          href="https://github.com/juninmd/sonido"
          target="_blank"
          rel="noreferrer"
        >
          Abrir no GitHub
        </Button>
      </Stack>
      <Stack direction="row">
        <Button
          size="lg"
          iconStart={<Icon name="star" />}
          onClick={(e) => {
            burst(e.currentTarget);
          }}
        >
          Concluir lição
        </Button>
        <Button size="sm" variant="secondary">
          Pequeno
        </Button>
        <Button
          loading={loading}
          onClick={() => {
            setLoading(true);
            setTimeout(() => {
              setLoading(false);
            }, 1500);
          }}
        >
          Sincronizar
        </Button>
        <Button size="icon" variant="secondary" aria-label="Favoritar">
          <Icon name="heart" />
        </Button>
      </Stack>
      <Stack direction="row">
        <Button disabled>Desabilitado</Button>
        <Button variant="secondary" disabled>
          Desabilitado
        </Button>
        <Button variant="danger" disabled>
          Excluir
        </Button>
      </Stack>
      <Stack direction="row">
        <Button appearance="outline" size="xs" variant="secondary">
          Abrir terminal
        </Button>
        <Button appearance="outline" size="xs" variant="primary">
          Copiar saída
        </Button>
        <Button appearance="outline" size="xs" variant="danger">
          Excluir
        </Button>
      </Stack>
      <Stack direction="row" gap="md" align="center" wrap>
        {/* asChild: o visual e o comportamento vão para o filho (aqui um <a>; no Next, o <Link>). */}
        <Button asChild variant="primary" iconEnd={<Icon name="play" />}>
          <a href="#docs">Ler a documentação</a>
        </Button>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`,c={title:`Ações/Button`,component:t,parameters:{sonido:{code:s},docs:{description:{component:'Com `asChild`, o Button passa classes, eventos e ref para o único filho, sem criar outro elemento: `<Button asChild><Link href="/docs">Docs</Link></Button>` vira um link do seu router com cara de botão. Botão base para toda ação. Use um `primary` por área; `press` dá a sombra tátil para CTAs de jogo/lição; `loading` desabilita e anuncia `aria-busy`. Combine com `burst()` para celebrar uma conquista. Com `href` (e `target`, `rel`, `download`) vira um `<a>` com o mesmo visual; desabilitado ou carregando, perde o `href` e ganha `aria-disabled`.'}}}},l={render:()=>(0,o.jsx)(i,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};