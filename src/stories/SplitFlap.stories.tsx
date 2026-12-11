import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { SplitFlap } from "../index";

const code = `function Demo() {
  const gates = ["PORTAO 4", "EMBARQUE", "ATRASADO"];
  const [i, setI] = useState(0);
  return (
    <Stack gap="md" align="start">
      <SplitFlap value={gates[i]} length={8} />
      <Button variant="secondary" size="sm" onClick={() => setI((i + 1) % gates.length)}>
        Próximo aviso
      </Button>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof SplitFlap> = {
  title: "Movimento/SplitFlap",
  component: SplitFlap,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Placar de palhetas: cada letra vira quando muda.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof SplitFlap> = { render: () => <LiveExample code={code} /> };
