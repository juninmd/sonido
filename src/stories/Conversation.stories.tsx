import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Conversation } from "../index";

const code = `function Demo() {
  const [items, setItems] = useState(() => Array.from({ length: 8 }, (_, i) => "Mensagem " + (i + 1)));
  return (
    <Stack gap="sm">
      <Conversation label="Conversa com o assistente" height={220}>
        {items.map((item) => (
          <SpeechBubble key={item} text={item} />
        ))}
      </Conversation>
      <Button variant="secondary" onClick={() => setItems([...items, "Mensagem " + (items.length + 1)])}>
        Nova mensagem
      </Button>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Conversation> = {
  title: "IA/Conversation",
  component: Conversation,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Chat que acompanha a resposta enquanto a pessoa está no fim e para de puxar quando ela sobe.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Conversation> = { render: () => <LiveExample code={code} /> };
