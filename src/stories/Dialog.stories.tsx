import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Dialog } from "../index";

const code = `function Demo() {
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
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
        <p style={{ margin: 0, fontSize: 13 }}>Sem estado controlado: abrir, Esc e o X fecham sozinhos.</p>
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
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Dialog> = {
  title: "Superfícies/Dialog",
  component: Dialog,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Pronto (\`title\`, \`footer\`, \`trigger\`) ou em partes, quando \`title\` é omitido: \`Dialog.Trigger\` e \`Dialog.Close\` (com \`asChild\`), \`Dialog.Content\`, \`Dialog.Header\`, \`Dialog.Title\`, \`Dialog.Description\` e \`Dialog.Footer\`. Diálogo sobre \`<dialog>\` nativo (foco preso, Esc e clique no fundo fecham). \`drawer\` desliza da direita para detalhes.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Dialog> = { render: () => <LiveExample code={code} /> };
