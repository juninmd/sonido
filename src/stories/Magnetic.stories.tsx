import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Magnetic } from "../index";

const code = `function Demo() {
  return (
    <Magnetic strength={10}>
      <Button size="lg">Começar agora</Button>
    </Magnetic>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Magnetic> = {
  title: "Movimento/Magnetic",
  component: Magnetic,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Puxa o conteúdo de leve na direção do mouse. Para um único botão de destaque; não age no toque nem com movimento reduzido.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Magnetic> = { render: () => <LiveExample code={code} /> };
