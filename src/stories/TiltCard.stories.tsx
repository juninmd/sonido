import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { TiltCard } from "../index";

const code = `function Demo() {
  return (
    <TiltCard style={{ maxWidth: 320 }}>
      <Stack gap="xs">
        <Text weight="strong" size="lg">
          Plano anual
        </Text>
        <Text tone="dim">Dois meses de desconto.</Text>
      </Stack>
    </TiltCard>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof TiltCard> = {
  title: "Superfícies/TiltCard",
  component: TiltCard,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Cartão que se inclina em 3D na direção do mouse, com reflexo. Parado no toque e com movimento reduzido.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof TiltCard> = { render: () => <LiveExample code={code} /> };
