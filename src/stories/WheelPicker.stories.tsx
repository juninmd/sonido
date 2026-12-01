import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { WheelPicker } from "../index";

const code = `const horas = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
const minutos = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, "0"));

function Demo() {
  const [valor, setValor] = useState(["21", "30"]);
  return (
    <Stack align="center">
      <WheelPicker
        label="Horário do lembrete"
        columns={[{ label: "Hora", options: horas }, { label: "Minuto", options: minutos }]}
        value={valor}
        onChange={setValor}
        separator=":"
      />
      <Text size="xs" tone="dim">Lembrete às {valor.join(":")}</Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof WheelPicker> = {
  title: "Formulários/WheelPicker",
  component: WheelPicker,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Roda de seleção com scroll-snap nativo: rola com dedo, roda do mouse ou trackpad. Cada coluna é um listbox com setas, PgUp/PgDn, Home/End e busca ao digitar.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof WheelPicker> = { render: () => <LiveExample code={code} /> };
