import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ShimmerText } from "../index";

const code = `function Demo() {
  return <ShimmerText>Conferindo as vendas do dia…</ShimmerText>;
}

render(<Demo />);
`;

const meta: Meta<typeof ShimmerText> = {
  title: "Movimento/ShimmerText",
  component: ShimmerText,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Texto com um reflexo que passa, para dizer que ainda está trabalhando.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ShimmerText> = { render: () => <LiveExample code={code} /> };
