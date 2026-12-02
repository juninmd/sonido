import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { AlertDialog } from "../index";

const code = `function Demo() {
  const [deleted, setDeleted] = useState(false);
  return (
    <Stack>
      <AlertDialog>
        <AlertDialog.Trigger>Excluir conta</AlertDialog.Trigger>
        <AlertDialog.Content>
          <AlertDialog.Header>
            <AlertDialog.Title>Excluir a conta?</AlertDialog.Title>
            <AlertDialog.Description>Esta ação não pode ser desfeita. Seu progresso será apagado.</AlertDialog.Description>
          </AlertDialog.Header>
          <AlertDialog.Footer>
            <AlertDialog.Cancel>Cancelar</AlertDialog.Cancel>
            <AlertDialog.Action variant="danger" onClick={() => setDeleted(true)}>Excluir</AlertDialog.Action>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog>
      <Text>{deleted ? "Conta excluída." : "Conta ativa."}</Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof AlertDialog> = {
  title: "Ações/AlertDialog",
  component: AlertDialog,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Diálogo de confirmação para ações destrutivas ou irreversíveis (\`role="alertdialog"\`). O foco começa em Cancelar, Esc fecha e o clique no fundo não fecha, para não confirmar nem cancelar sem querer.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof AlertDialog> = { render: () => <LiveExample code={code} /> };
