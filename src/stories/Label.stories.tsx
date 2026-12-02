import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Label } from "../index";

const code = `function Demo() {
  return (
    <Stack gap="sm" style={{ maxWidth: 360 }}>
      <Label htmlFor="nome">Nome completo</Label>
      <input id="nome" type="text" placeholder="Como aparece no cartão" />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Label> = {
  title: "Formulários/Label",
  component: Label,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Rótulo de campo com a mesma tipografia do \`TextField\`. Ligue ao controle com \`htmlFor\` para que o clique e o leitor de tela o associem.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Label> = { render: () => <LiveExample code={code} /> };
