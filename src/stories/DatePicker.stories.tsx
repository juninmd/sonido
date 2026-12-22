import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { DatePicker } from "../index";

const code = `function Demo() {
  const [data, setData] = useState(null);
  return (
    <div style={{ maxWidth: 280, minHeight: 420 }}>
      <DatePicker label="Data da entrega" value={data} onChange={setData} min={new Date()} clearable hint="Só datas a partir de hoje." />
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof DatePicker> = {
  title: "Formulários/DatePicker",
  component: DatePicker,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Campo de data que abre um \`Calendar\` num \`Popover\`. Formata no locale do provider. Com \`clearable\`, mostra "Limpar" quando há data escolhida.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof DatePicker> = { render: () => <LiveExample code={code} /> };
