import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SlideButton } from "../index";

const code = `function Demo() {
  const [paid, setPaid] = useState(false);
  return (
    <div style={{ maxWidth: 340 }}>
      <Stack gap="sm">
        <SlideButton label="Deslize para pagar" disabled={paid} onConfirm={() => setPaid(true)} />
        <Text tone="dim" size="xs">{paid ? "Pagamento enviado." : "Nada foi cobrado."}</Text>
      </Stack>
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof SlideButton> = {
  title: "Ações/SlideButton",
  component: SlideButton,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Confirma deslizando até o fim; no teclado, a tecla End.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SlideButton> = { render: () => <LiveExample code={code} /> };
