import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Spotlight } from "../index";

const code = `function Demo() {
  return (
    <Grid min="220px">
      <Spotlight>
        <Stack gap="xs">
          <Text weight="strong">Relatórios</Text>
          <Text tone="dim">Passe o mouse para acender.</Text>
        </Stack>
      </Spotlight>
      <Spotlight tone="aqua">
        <Stack gap="xs">
          <Text weight="strong">Automações</Text>
          <Text tone="dim">O tom muda a cor do foco.</Text>
        </Stack>
      </Spotlight>
    </Grid>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Spotlight> = {
  title: "Superfícies/Spotlight",
  component: Spotlight,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Superfície em que um foco de luz acompanha o ponteiro, acendendo o fundo e a borda por perto.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Spotlight> = { render: () => <LiveExample code={code} /> };
