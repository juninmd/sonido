import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Kbd } from "../index";

const code = `function Demo() {
  return (
    <Stack direction="row" gap="xl">
      <Stack direction="row" gap="xs" wrap={false}>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
        <Text tone="dim">abre a paleta</Text>
      </Stack>
      <Stack direction="row" gap="xs" wrap={false}>
        <Kbd>/</Kbd>
        <Text tone="dim">busca</Text>
      </Stack>
      <Stack direction="row" gap="xs" wrap={false}>
        <Kbd>1</Kbd>
        <Text tone="dim">a</Text>
        <Kbd>9</Kbd>
        <Text tone="dim">abrem o dock</Text>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Kbd> = {
  title: "Exibição/Kbd",
  component: Kbd,
  parameters: {
    sonido: { code },
    docs: {
      description: { component: `Tecla de atalho em linha, com borda inferior mais grossa para parecer tecla física.` },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Kbd> = { render: () => <LiveExample code={code} /> };
