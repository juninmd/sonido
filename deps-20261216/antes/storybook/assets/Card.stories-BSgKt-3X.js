import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,n as r,uu as i,yc as a}from"./iframe-Da__G4Hl.js";var o,s,c,l,u;function d(){return(d=e((()=>{t(),n(),o=i(),s=`function Demo() {
  return (
    <Grid min="240px">
      <Card tilt>
        <CardHeader>
          <CardTitle>Hollow Knight</CardTitle>
          <Badge tone="aqua" dot>
            Jogando
          </Badge>
        </CardHeader>
        <CardBody>32h jogadas · 87% das conquistas</CardBody>
        <ProgressBar value={0.87} label="Conquistas" size="sm" />
        <CardFooter>
          <Button size="sm" iconStart={<Icon name="play" />}>
            Continuar
          </Button>
        </CardFooter>
      </Card>
      <Card surface="solid" interactive>
        <CardHeader>
          <CardTitle>Lição 12</CardTitle>
          <Badge tone="gold">+20 XP</Badge>
        </CardHeader>
        <CardBody>Passado simples · 15 exercícios</CardBody>
        <CardFooter>
          <Button size="sm" variant="secondary">
            Revisar
          </Button>
        </CardFooter>
      </Card>
      <Card surface="solid">
        <Card.Media />
        <Card.Header>
          <Card.Title>Plano Pro</Card.Title>
          <Card.Description>Para quem lança toda semana.</Card.Description>
        </Card.Header>
        <Card.Body>R$ 39/mês</Card.Body>
        <Card.Footer>
          <Button size="sm" variant="ghost">
            Detalhes
          </Button>
          <Button size="sm">Assinar</Button>
        </Card.Footer>
      </Card>
      <Card as="section" aria-label="Resumo da semana">
        <CardTitle>Seção semântica</CardTitle>
        <CardBody>Com a prop as, a superfície vira section, article, form, li ou fieldset sem perder o estilo.</CardBody>
      </Card>
      <Card href="#licao-3" padding="sm" surface="solid" actions={<Button size="sm" variant="ghost">Remover</Button>}>
        <CardTitle>Lição 3</CardTitle>
        <CardBody>Com href o cartão inteiro vira link; as ações ficam fora dele, sem botão aninhado.</CardBody>
      </Card>
      <Card as="fieldset" padding="sm" surface="solid">
        <legend>Lembretes</legend>
        <label>
          <input type="checkbox" defaultChecked /> Revisão diária
        </label>
      </Card>
    </Grid>
  );
}

render(<Demo />);
`,c={title:`Superfícies/Card`,component:a,parameters:{sonido:{code:s},docs:{description:{component:'Contêiner de conteúdo em vidro (`glass`) ou sólido. `interactive` eleva no hover; `tilt` adiciona inclinação 3D e spotlight (só com mouse e sem reduced-motion). Montado em partes: `Card.Media`, `Card.Header`, `Card.Title`, `Card.Description`, `Card.Body` e `Card.Footer` (também como `CardHeader`, `CardTitle`...). Use só as que precisar. `href` torna o cartão inteiro um link com foco visível, e `actions` põe botões fora do link; `as="fieldset"` agrupa campos com o reset do navegador já tirado.'}}}},l={render:()=>(0,o.jsx)(r,{code:s})},u=[`Exemplo`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Exemplo,u as __namedExportsOrder,c as default};