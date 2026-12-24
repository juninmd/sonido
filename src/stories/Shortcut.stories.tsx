import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { Shortcut } from "../index";

const code = `function Demo() {
  const [count, setCount] = useState(0);
  const [last, setLast] = useState("nenhum ainda");
  useHotkey("mod+k", () => {
    setCount((n) => n + 1);
    setLast("abrir paleta");
  });
  useHotkey("shift+?", () => {
    setCount((n) => n + 1);
    setLast("mostrar atalhos");
  });
  return (
    <Stack gap="lg">
      <Stack gap="sm">
        <Text weight="strong">Combinações prontas</Text>
        <Stack direction="row" gap="lg" wrap>
          <Stack direction="row" gap="sm" wrap={false}>
            <Shortcut combo="mod+k" />
            <Text tone="dim">Abrir paleta</Text>
          </Stack>
          <Stack direction="row" gap="sm" wrap={false}>
            <Shortcut combo="mod+shift+p" />
            <Text tone="dim">Comandos</Text>
          </Stack>
          <Stack direction="row" gap="sm" wrap={false}>
            <Shortcut combo="alt+arrowleft" />
            <Text tone="dim">Voltar</Text>
          </Stack>
        </Stack>
      </Stack>
      <Stack gap="sm">
        <Text weight="strong">Mac e Windows lado a lado</Text>
        <Stack direction="row" gap="lg" wrap>
          <Stack direction="row" gap="sm" wrap={false}>
            <Shortcut combo="mod+shift+k" platform="mac" />
            <Text tone="dim">Mac</Text>
          </Stack>
          <Stack direction="row" gap="sm" wrap={false}>
            <Shortcut combo="mod+shift+k" platform="pc" />
            <Text tone="dim">Windows e Linux</Text>
          </Stack>
        </Stack>
      </Stack>
      <Stack gap="sm">
        <Text weight="strong">Atalhos ao vivo</Text>
        <Text size="xs" tone="dim">
          Pressione <Shortcut combo="mod+k" /> ou <Shortcut combo="shift+?" /> nesta página.
        </Text>
        <Text size="sm">
          Disparos: <b>{count}</b> · último: {last}
        </Text>
      </Stack>
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof Shortcut> = {
  title: "Exibição/Shortcut",
  component: Shortcut,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Combinação de atalho em teclas com plataforma detectada: \`mod\` vira ⌘ no Mac e Ctrl no Windows/Linux, e teclas como setas, Enter, Esc e Backspace ganham símbolos próprios. O \`useHotkey\` registra o mesmo formato (\`"mod+shift+k"\`) no teclado, exige os modificadores exatos, ignora campos editáveis e remove o listener ao desmontar.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof Shortcut> = { render: () => <LiveExample code={code} /> };
