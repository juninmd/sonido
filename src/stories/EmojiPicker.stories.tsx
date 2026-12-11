import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { EmojiPicker } from "../index";

const code = `function Demo() {
  const [picked, setPicked] = useState("");
  return (
    <Stack gap="sm">
      <EmojiPicker label="Reagir" onSelect={setPicked} />
      <Text tone="dim" size="xs">{picked ? "Escolhido: " + picked : "Nada escolhido."}</Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof EmojiPicker> = {
  title: "Formulários/EmojiPicker",
  component: EmojiPicker,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Grade de emojis com busca por nome em pt-BR.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof EmojiPicker> = { render: () => <LiveExample code={code} /> };
