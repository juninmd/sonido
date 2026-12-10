import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { TextReveal } from "../index";

const code = `function Demo() {
  const [run, setRun] = useState(0);
  return (
    <Stack gap="md" key={run}>
      <TextReveal as="h2" text="Suas vendas, claras desde o primeiro dia" />
      <TextReveal effect="rise" text="Cada palavra sobe na sua vez." />
      <TextReveal by="char" effect="fade" text="Ou letra por letra." />
      <Stack direction="row">
        <Button variant="secondary" size="sm" onClick={() => setRun(run + 1)}>
          Repetir
        </Button>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof TextReveal> = {
  title: "Movimento/TextReveal",
  component: TextReveal,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Texto que se revela ao entrar na tela, por palavra ou letra. O leitor de tela recebe a frase inteira; com movimento reduzido o texto já aparece pronto.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof TextReveal> = { render: () => <LiveExample code={code} /> };
