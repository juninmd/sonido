import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { MessageQueue } from "../index";

const code = `function Demo() {
  const [items, setItems] = useState([
    { id: "1", text: "Agora mostre por região" },
    { id: "2", text: "E exporte em CSV" },
  ]);
  return <MessageQueue items={items} onRemove={(id) => setItems(items.filter((i) => i.id !== id))} />;
}

render(<Demo />);
`;

const meta: Meta<typeof MessageQueue> = {
  title: "IA/MessageQueue",
  component: MessageQueue,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Mensagens esperando o assistente terminar a resposta atual.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof MessageQueue> = { render: () => <LiveExample code={code} /> };
