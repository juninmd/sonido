import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { BorderBeam } from "../index";

const code = `function Demo() {
  const [active, setActive] = useState(true);
  return (
    <Stack gap="md">
      <BorderBeam active={active}>
        <Stack gap="xs">
          <Text weight="strong">Importando 1.240 produtos</Text>
          <Text tone="dim">O feixe para quando termina.</Text>
        </Stack>
      </BorderBeam>
      <Switch label="Em andamento" checked={active} onChange={setActive} />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof BorderBeam> = {
  title: "Superfícies/BorderBeam",
  component: BorderBeam,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Um feixe de luz percorre a borda para marcar o item em andamento. Sem movimento, vira borda inteira na cor do tom.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof BorderBeam> = { render: () => <LiveExample code={code} /> };
