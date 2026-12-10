import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { HoldButton } from "../index";

const code = `function Demo() {
  const [count, setCount] = useState(0);
  return (
    <Stack direction="row">
      <HoldButton onConfirm={() => setCount(count + 1)}>Segure para apagar</HoldButton>
      <Text tone="dim" size="xs">
        {"Apagados: " + count}
      </Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof HoldButton> = {
  title: "Ações/HoldButton",
  component: HoldButton,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Confirma segurando o botão: soltar antes cancela. Funciona com toque, mouse, Espaço e Enter; leitor de tela confirma com dois cliques.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof HoldButton> = { render: () => <LiveExample code={code} /> };
