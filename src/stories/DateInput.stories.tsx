import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { DateInput } from "../index";

const code = `function Demo() {
  const [date, setDate] = useState("");
  return (
    <Stack gap="sm">
      <DateInput label="Data de nascimento" value={date} onChange={setDate} hint="Ex.: 28 11 1990" />
      <Text tone="dim" size="xs">
        {"Valor: " + (date || "incompleto")}
      </Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof DateInput> = {
  title: "Formulários/DateInput",
  component: DateInput,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Data digitada em três campos na ordem do idioma, com avanço automático, colagem e validação. Bom para nascimento e documentos.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof DateInput> = { render: () => <LiveExample code={code} /> };
