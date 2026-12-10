import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SignaturePad } from "../index";

const code = `function Demo() {
  const [png, setPng] = useState(null);
  return (
    <Stack gap="sm">
      <SignaturePad label="Assine aqui" onChange={setPng} />
      <Text tone="dim" size="xs">
        {png ? "Assinatura pronta para enviar." : "Ainda sem assinatura."}
      </Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof SignaturePad> = {
  title: "Formulários/SignaturePad",
  component: SignaturePad,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Assinatura com dedo, caneta ou mouse, com desfazer e limpar. Quem não pode desenhar digita o nome.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SignaturePad> = { render: () => <LiveExample code={code} /> };
