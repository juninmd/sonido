import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Text } from "../index";

const code = `function Demo() {
  return (
    <Stack gap="lg">
      <Stack gap="xs">
        <Text size="lg" weight="strong">Hollow Knight</Text>
        <Text tone="dim">Metroidvania com 42 chefes e um mapa que você mesmo desenha.</Text>
      </Stack>
      <Stack direction="row" gap="xl">
        <Stack gap="xs">
          <Text size="xs" tone="dim">Horas jogadas</Text>
          <Text weight="strong" numeric>32h 14min</Text>
        </Stack>
        <Stack gap="xs">
          <Text size="xs" tone="dim">Preço</Text>
          <Text weight="strong" numeric tone="success">R$ 27,99</Text>
        </Stack>
      </Stack>
      <Text as="p" size="xs" tone="faint">
        Os preços vêm da loja e atualizam a cada hora.
      </Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Text> = {
  title: "Layout/Text",
  component: Text,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Texto do corpo na escala de 3 tamanhos (\`xs\` 13px, \`sm\` 15px, \`lg\` 18px). A hierarquia vem de \`weight\` e \`tone\`, não de tamanhos novos. \`numeric\` alinha algarismos (preço, tempo) sem trocar de fonte; \`truncate\` corta em uma linha. Use no lugar de \`style={{ fontSize, color }}\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Text> = { render: () => <LiveExample code={code} /> };
