import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Stepper } from "../index";

const code = `function Demo() {
  const [current, setCurrent] = useState(1);
  return (
    <Stack>
      <Stepper
        current={current}
        steps={[
          { label: "Conta", description: "E-mail e senha" },
          { label: "Perfil", description: "Nome e avatar" },
          { label: "Biblioteca", description: "Importar da Steam" },
          { label: "Pronto" },
        ]}
      />
      <Stepper
        collapseLabels={false}
        current={current}
        steps={[{ label: "Conta" }, { label: "Perfil" }, { label: "Biblioteca" }, { label: "Pronto" }]}
      />
      <Stack direction="row">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setCurrent(Math.max(0, current - 1));
          }}
        >
          Voltar
        </Button>
        <Button
          size="sm"
          onClick={() => {
            setCurrent(Math.min(3, current + 1));
          }}
        >
          Avançar
        </Button>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Stepper> = {
  title: "Navegação/Stepper",
  component: Stepper,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Indicador de etapas horizontal ou vertical: feita (check), atual (destaque) e pendente. Em até 520px de largura só o rótulo do passo atual aparece; \`collapseLabels={false}\` mantém todos (o segundo indicador do exemplo).`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Stepper> = { render: () => <LiveExample code={code} /> };
