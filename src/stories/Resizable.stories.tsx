import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Resizable } from "../index";

const code = `function Demo() {
  const [sizes, setSizes] = useState([40, 60]);
  return (
    <Stack>
      <div style={{ height: 220 }}>
        <Resizable direction="horizontal" onLayout={setSizes}>
          <Resizable.Panel defaultSize={40} minSize={20}>
            <Card surface="solid" padding="sm">
              <Text tone="dim">Lista</Text>
            </Card>
          </Resizable.Panel>
          <Resizable.Handle withHandle />
          <Resizable.Panel defaultSize={60} minSize={30}>
            <Card surface="solid" padding="sm">
              <Text tone="dim">Detalhe</Text>
            </Card>
          </Resizable.Panel>
        </Resizable>
      </div>
      <Text tone="dim">Tamanhos: {sizes.map((s) => \`\${Math.round(s)}%\`).join(" / ")}</Text>
    </Stack>
  );
}

render(<Demo />);
`;
const meta: Meta<typeof Resizable> = {
  title: "Layout/Resizable",
  component: Resizable,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Painéis lado a lado ou empilhados, com divisória arrastável. A divisória é um \`role="separator"\` focável: setas movem, Shift dobra o passo, Home e End vão aos limites.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Resizable> = { render: () => <LiveExample code={code} /> };
