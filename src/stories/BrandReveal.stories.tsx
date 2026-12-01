import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { BrandReveal } from "../index";

const code = `function Demo() {
  const [vez, setVez] = useState(0);
  return (
    <Stack align="center">
      <BrandReveal label="Sonido" mark="S" playKey={vez} />
      <Button size="sm" onClick={() => setVez((v) => v + 1)}>Tocar de novo</Button>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof BrandReveal> = {
  title: "Movimento/BrandReveal",
  component: BrandReveal,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Abertura de marca: uma bolha de vidro incha, vira ladrilho e revela a marca. Com movimento reduzido mostra o estado final na hora. Use em splash e primeira abertura.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof BrandReveal> = { render: () => <LiveExample code={code} /> };
