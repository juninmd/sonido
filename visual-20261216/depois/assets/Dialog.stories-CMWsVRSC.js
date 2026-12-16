import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,k as n,ls as r,n as i,uu as a}from"./iframe-eepMFH7J.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{t(),n(),o=a(),s=`function Demo() {
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  return (
    <Stack direction="row">
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Abrir modal
      </Button>
      <Button
        variant="secondary"
        onClick={() => {
          setOpen2(true);
        }}
      >
        Abrir drawer
      </Button>
      <Dialog
        open={open}
        onClose={() => {
          setOpen(false);
        }}
        title="Adicionar jogo"
        description="Escolha a pasta onde o jogo está instalado."
        footer={[
          <Button
            key={1}
            variant="ghost"
            onClick={() => {
              setOpen(false);
            }}
          >
            Cancelar
          </Button>,
          <Button
            key={2}
            onClick={() => {
              setOpen(false);
            }}
          >
            Adicionar
          </Button>,
        ]}
      />
      <Dialog
        variant="drawer"
        open={open2}
        onClose={() => {
          setOpen2(false);
        }}
        title="Detalhes"
        description="Painel lateral para informações extras."
      >
        <ProgressRing value={0.72} label="Progresso" size={96}>
          72%
        </ProgressRing>
      </Dialog>
      <Dialog
        portal
        trigger={(p) => (
          <Button variant="secondary" {...p}>
            Abrir com trigger
          </Button>
        )}
        title="Trigger e portal"
        description="O gatilho recebe onClick e os atributos ARIA; o <dialog> é montado no body."
      >
        <Text as="p" size="xs">Sem estado controlado: abrir, Esc e o X fecham sozinhos.</Text>
      </Dialog>
      <Dialog>
        <Dialog.Trigger asChild>
          <Button variant="danger">Excluir projeto</Button>
        </Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Header>
            <Dialog.Title>Excluir “sonido-site”?</Dialog.Title>
            <Dialog.Description>Isso apaga 14 páginas e o histórico.</Dialog.Description>
          </Dialog.Header>
          <TextField label="Digite o nome para confirmar" placeholder="sonido-site" />
          <Dialog.Footer>
            <Dialog.Close asChild>
              <Button variant="ghost">Cancelar</Button>
            </Dialog.Close>
            <Dialog.Close asChild>
              <Button variant="danger">Excluir</Button>
            </Dialog.Close>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog>
    </Stack>
  );
}

render(<Demo />);
`,c=`function Demo() {
  const [open, setOpen] = useState(null);
  const close = () => {
    setOpen(null);
  };
  return (
    <Stack direction="row">
      <Button
        variant="secondary"
        onClick={() => {
          setOpen("lg");
        }}
      >
        Modal largo
      </Button>
      <Button
        variant="secondary"
        onClick={() => {
          setOpen("xl");
        }}
      >
        Tela cheia sem título
      </Button>
      <Dialog
        open={open === "lg"}
        onClose={close}
        size="lg"
        title="Comparar planos"
        description="O tamanho lg dá 760px para tabelas e formulários em duas colunas."
      >
        <Grid min="160px">
          <Stat label="Mensal" value={29} format={(n) => "R$ " + n} />
          <Stat label="Anual" value={290} format={(n) => "R$ " + n} />
        </Grid>
      </Dialog>
      <Dialog open={open === "xl"} onClose={close} size="xl" hideTitle flush title="Galeria do jogo">
        <Stack gap="md" style={{ padding: "var(--sn-space-6)" }}>
          <Text as="h2" size="lg" weight="strong">Galeria do jogo</Text>
          <Text as="p">
            Com hideTitle o título continua lido por leitores de tela e o fechar flutua no canto. Com flush a mídia
            encosta nas bordas; no celular o xl ocupa a tela toda.
          </Text>
        </Stack>
      </Dialog>
    </Stack>
  );
}

render(<Demo />);
`,l={title:`Superfícies/Dialog`,component:r,parameters:{sonido:{code:s},docs:{description:{component:"Pronto (`title`, `footer`, `trigger`) ou em partes, quando `title` é omitido: `Dialog.Trigger` e `Dialog.Close` (com `asChild`), `Dialog.Content`, `Dialog.Header`, `Dialog.Title`, `Dialog.Description` e `Dialog.Footer`. Diálogo sobre `<dialog>` nativo (foco preso, Esc e clique no fundo fecham). `drawer` desliza da direita para detalhes."}}}},u={render:()=>(0,o.jsx)(i,{code:s})},d={render:()=>(0,o.jsx)(i,{code:c})},f=[`Exemplo`,`Tamanhos`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={code} />
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <LiveExample code={sizes} />
}`,...d.parameters?.docs?.source}}}})))()}p();export{u as Exemplo,d as Tamanhos,f as __namedExportsOrder,l as default};