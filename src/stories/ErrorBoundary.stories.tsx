import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ErrorBoundary } from "../index";

const code = `function Painel({ quebrado }) {
  if (quebrado) throw new Error("Falhou ao montar o painel");
  return <Text>Estatísticas carregadas.</Text>;
}

function Demo() {
  const [quebrado, setQuebrado] = useState(true);
  return (
    <Stack>
      <ErrorBoundary
        description="Os outros painéis seguem funcionando."
        onReset={() => setQuebrado(false)}
        onError={() => {}}
      >
        <Painel quebrado={quebrado} />
      </ErrorBoundary>
      <Button variant="secondary" onClick={() => setQuebrado(true)}>
        Quebrar de novo
      </Button>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ErrorBoundary> = {
  title: "Feedback/ErrorBoundary",
  component: ErrorBoundary,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Prende um erro de render numa região: o resto da tela segue usável e a região oferece "Tentar de novo". Use \`resetKeys\` para limpar o erro quando a rota ou o filtro mudar.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ErrorBoundary> = { render: () => <LiveExample code={code} /> };
