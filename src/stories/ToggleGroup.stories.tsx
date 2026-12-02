import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ToggleGroup } from "../index";

const code = `function Demo() {
  const [align, setAlign] = useState("left");
  const [tags, setTags] = useState(["pdf"]);
  return (
    <Stack>
      <ToggleGroup type="single" value={align} onValueChange={setAlign} aria-label="Alinhamento">
        <ToggleGroup.Item value="left">Esquerda</ToggleGroup.Item>
        <ToggleGroup.Item value="center">Centro</ToggleGroup.Item>
        <ToggleGroup.Item value="right">Direita</ToggleGroup.Item>
      </ToggleGroup>
      <ToggleGroup type="multiple" value={tags} onValueChange={setTags} variant="outline" aria-label="Formatos">
        <ToggleGroup.Item value="pdf">PDF</ToggleGroup.Item>
        <ToggleGroup.Item value="docx">DOCX</ToggleGroup.Item>
        <ToggleGroup.Item value="md">Markdown</ToggleGroup.Item>
      </ToggleGroup>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ToggleGroup> = {
  title: "Ações/ToggleGroup",
  component: ToggleGroup,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Conjunto de botões ligado/desligado. \`type="single"\` deixa uma opção ligada por vez (clicar na ligada a desliga); \`type="multiple"\` liga várias. Cada item é \`ToggleGroup.Item\` com \`value\`. Teclado: Tab entra no item ligado (ou no primeiro); setas movem entre os itens com volta, Home e End vão às pontas, e itens desabilitados são pulados.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ToggleGroup> = { render: () => <LiveExample code={code} /> };
