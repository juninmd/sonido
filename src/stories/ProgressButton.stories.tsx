import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ProgressButton } from "../index";

const code = `function Demo() {
  const [progress, setProgress] = useState(null);
  const status = progress === null ? "idle" : progress >= 100 ? "done" : "busy";
  useEffect(() => {
    if (progress === null) return;
    const t = setTimeout(
      () => setProgress(progress >= 100 ? null : progress + 10),
      progress >= 100 ? 2000 : 250,
    );
    return () => clearTimeout(t);
  }, [progress]);
  return (
    <Stack direction="row">
      <ProgressButton status={status} progress={progress ?? 0} onClick={() => setProgress(0)}>
        Baixar relatório
      </ProgressButton>
      <ProgressButton status="error" errorLabel="Falhou, tentar de novo" />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ProgressButton> = {
  title: "Ações/ProgressButton",
  component: ProgressButton,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Botão que mostra o andamento dentro dele para baixar, exportar ou enviar, sem perder o foco.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ProgressButton> = { render: () => <LiveExample code={code} /> };
