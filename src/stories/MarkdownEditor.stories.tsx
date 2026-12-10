import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Markdown, MarkdownEditor } from "../index";

const code = `function Demo() {
  const [text, setText] = useState(
    "## Novidades\\n\\nAgora o pedido sai com **Pix** e _recibo_.\\n\\n- Estoque em tempo real\\n- [Ajuda](https://example.com)",
  );
  return (
    <Stack gap="md">
      <MarkdownEditor label="Descrição do produto" value={text} onChange={setText} />
      <Card>
        <Markdown source={text} />
      </Card>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof MarkdownEditor> = {
  title: "Formulários/MarkdownEditor",
  component: MarkdownEditor,
  subcomponents: { Markdown },
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Editor de texto formatado em Markdown com barra, Ctrl+B e Ctrl+I e prévia segura (sem HTML cru).`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof MarkdownEditor> = { render: () => <LiveExample code={code} /> };
