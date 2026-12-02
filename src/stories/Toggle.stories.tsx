import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Toggle } from "../index";

const code = `function Demo() {
  const [bold, setBold] = useState(true);
  const [mute, setMute] = useState(false);
  return (
    <Stack direction="row">
      <Toggle pressed={bold} onPressedChange={setBold} aria-label="Negrito">
        <b>B</b>
      </Toggle>
      <Toggle pressed={mute} onPressedChange={setMute} variant="outline">
        {mute ? "Som desligado" : "Som ligado"}
      </Toggle>
      <Toggle defaultPressed size="sm">Sem estado externo</Toggle>
      <Toggle disabled>Indisponível</Toggle>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Toggle> = {
  title: "Ações/Toggle",
  component: Toggle,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Botão de duas posições que mantém o estado ligado (\`aria-pressed\`). Use para ligar ou desligar uma opção isolada; para um conjunto de opções, use \`ToggleGroup\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Toggle> = { render: () => <LiveExample code={code} /> };
