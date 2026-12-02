import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { AspectRatio } from "../index";

const code = `function Demo() {
  return (
    <Grid min="220px">
      <AspectRatio ratio={16 / 9}>
        <Card surface="solid" padding="md">
          <Text tone="dim">16 / 9</Text>
        </Card>
      </AspectRatio>
      <AspectRatio ratio={1}>
        <Card surface="solid" padding="md">
          <Text tone="dim">1 / 1</Text>
        </Card>
      </AspectRatio>
    </Grid>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof AspectRatio> = {
  title: "Layout/AspectRatio",
  component: AspectRatio,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Mantém uma proporção fixa (\`ratio\`, largura / altura) para mídia e cartões. Os filhos diretos ocupam a caixa inteira.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof AspectRatio> = { render: () => <LiveExample code={code} /> };
