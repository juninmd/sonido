import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { TitleBar } from "../index";

const code = `function Demo() {
  const [maximized, setMaximized] = useState(false);
  const [log, setLog] = useState("Nenhuma ação ainda.");
  return (
    <Stack>
      <TitleBar
        title="Games Gallery"
        icon={<Icon name="grid" />}
        maximized={maximized}
        onMinimize={() => setLog("Minimizar")}
        onToggleMaximize={() => setMaximized((m) => !m)}
        onClose={() => setLog("Fechar")}
      />
      <Text tone="dim">Última ação: {log}</Text>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof TitleBar> = {
  title: "Layout/TitleBar",
  component: TitleBar,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Barra de título para janela sem moldura nativa (Tauri, Electron). Tudo chega por callbacks; \`onResizeStart\` liga as 8 bordas de redimensionar.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof TitleBar> = { render: () => <LiveExample code={code} /> };
