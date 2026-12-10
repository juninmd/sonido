import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Loader } from "../index";

const code = `function Demo() {
  return (
    <Stack direction="row" gap="xl" wrap align="center">
      <Loader variant="dots" />
      <Loader variant="bars" />
      <Loader variant="morph" />
      <Loader variant="orbit" />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Loader> = {
  title: "Feedback/Loader",
  component: Loader,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Indicadores de espera: pontos, barras, forma que muda e órbitas. Parados com movimento reduzido.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Loader> = { render: () => <LiveExample code={code} /> };
