import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Tour } from "../index";

const code = `function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <Stack gap="md">
      <Stack direction="row">
        <Button id="tour-novo">Novo pedido</Button>
        <Button id="tour-exportar" variant="secondary">
          Exportar
        </Button>
      </Stack>
      <Stack direction="row">
        <Button variant="ghost" onClick={() => setOpen(true)}>
          Fazer o tour
        </Button>
      </Stack>
      <Tour
        open={open}
        onClose={() => setOpen(false)}
        steps={[
          { target: "#tour-novo", title: "Comece aqui", body: "Registre a primeira venda." },
          { target: "#tour-exportar", title: "Leve seus dados", body: "Baixe tudo em planilha." },
          { title: "Pronto", body: "Você já sabe o essencial." },
        ]}
      />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Tour> = {
  title: "Feedback/Tour",
  component: Tour,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Passo a passo guiado que destaca partes da tela, com foco preso e Esc para sair.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Tour> = { render: () => <LiveExample code={code} /> };
