import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { DateRangePicker } from "../index";

const code = `function Demo() {
  const [periodo, setPeriodo] = useState({ start: null, end: null });
  return (
    <div style={{ maxWidth: 320, minHeight: 520 }}>
      <DateRangePicker label="Período" value={periodo} onChange={setPeriodo} hint="Atalhos terminam hoje." />
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof DateRangePicker> = {
  title: "Formulários/DateRangePicker",
  component: DateRangePicker,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Campo de período: \`Calendar\` em modo intervalo (\`range\` e \`onRangeChange\`) num \`Popover\`, com atalhos "Últimos N dias". O 1º clique define o início, o 2º o fim; se vier antes, os dois se invertem.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof DateRangePicker> = { render: () => <LiveExample code={code} /> };
