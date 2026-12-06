import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ColorPicker } from "../index";

const code = `function Demo() {
  const [color, setColor] = useState("#7c5cff");
  const presets = [
    { value: "#5b8cff", label: "Azul" },
    { value: "#13b3a0", label: "Verde-água" },
    { value: "#e8b000", label: "Âmbar" },
    { value: "#a651f0", label: "Roxo" },
    { value: "#e5484d", label: "Vermelho" },
  ];
  return (
    <Grid min="260px">
      <Stack gap="md">
        <ColorPicker
          label="Cor do agente"
          value={color}
          onValueChange={setColor}
          alpha
          presets={presets}
        />
        <Stack direction="row" gap="md" wrap={false}>
          <span
            aria-hidden
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              border: "1px solid var(--sn-color-border)",
              backgroundColor: color,
            }}
          />
          <Text numeric>{color.toUpperCase()}</Text>
        </Stack>
        <Text tone="dim">Clique no botão para abrir o cartão com opacidade.</Text>
      </Stack>
      <ColorPickerPanel value={color} onValueChange={setColor} presets={presets} />
    </Grid>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ColorPicker> = {
  title: "Formulários/ColorPicker",
  component: ColorPicker,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Botão com a amostra e o hexadecimal que abre um cartão de cor num \`Popover\`: área de saturação e brilho arrastável, trilhas de matiz e opacidade, campo hexadecimal que também lê \`rgb()\` e amostras rápidas em grupo de rádio. O \`ColorPickerPanel\` é o mesmo cartão solto, para montar num formulário ou numa página de configurações. Com poucas cores fixas, uma fileira de amostras basta.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ColorPicker> = { render: () => <LiveExample code={code} /> };
