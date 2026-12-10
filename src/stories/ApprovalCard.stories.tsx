import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ApprovalCard } from "../index";

const code = `function Demo() {
  const [decision, setDecision] = useState(undefined);
  return (
    <ApprovalCard
      title="Posso executar este comando?"
      detail="npm run build && npm test"
      allowAlways
      decision={decision}
      onDecide={setDecision}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ApprovalCard> = {
  title: "IA/ApprovalCard",
  component: ApprovalCard,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Pedido de permissão de um assistente antes de executar uma ação.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ApprovalCard> = { render: () => <LiveExample code={code} /> };
