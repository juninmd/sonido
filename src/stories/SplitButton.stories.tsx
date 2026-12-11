import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SplitButton } from "../index";

const code = `function Demo() {
  const [last, setLast] = useState("nada ainda");
  return (
    <Stack gap="sm" align="start">
      <SplitButton
        onClick={() => setLast("salvo")}
        actions={[
          { id: "new", label: "Salvar e criar outro", onSelect: () => setLast("salvo, novo formulário") },
          { id: "draft", label: "Salvar rascunho", onSelect: () => setLast("rascunho salvo") },
        ]}
      >
        Salvar pedido
      </SplitButton>
      <Text tone="dim" size="xs">{last}</Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof SplitButton> = {
  title: "Ações/SplitButton",
  component: SplitButton,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Ação principal em um clique e alternativas na seta ao lado.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SplitButton> = { render: () => <LiveExample code={code} /> };
