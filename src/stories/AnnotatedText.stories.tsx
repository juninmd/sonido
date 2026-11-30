import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { AnnotatedText } from "../index";

const code = `function Demo() {
  const dictionary = { casa: "house", azul: "blue" };
  return (
    <AnnotatedText
      label="Texto com palavras interativas"
      tokens={[
        { text: "A " },
        { text: "casa", id: "casa" },
        { text: " é " },
        { text: "azul", id: "azul" },
        { text: "." },
      ]}
      onWordClick={() => {}}
      renderPanel={(id) => <Text size="sm">{dictionary[id]}</Text>}
    />
  );
}

render(<Demo />);
`;

const meta: Meta<typeof AnnotatedText> = {
  title: "Exibição/AnnotatedText",
  component: AnnotatedText,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Texto com palavras interativas: cada token com `id` abre um único popover ancorado, com o conteúdo de `renderPanel`. Sem painel, só dispara `onWordClick`.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof AnnotatedText> = { render: () => <LiveExample code={code} /> };
