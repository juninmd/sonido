import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ScrollArea } from "../index";

const code = `const faixas = ["Brisa de março", "Vidro fosco", "Ladeira", "Ondas de rádio", "Céu de Olinda", "Coral", "Violeta", "Maré baixa", "Sereno", "Aurora", "Cais", "Fim de tarde"];

function Demo() {
  return (
    <Surface depth="recessed" padding="none" style={{ maxWidth: 420 }}>
      <ScrollArea label="Fila de reprodução" maxHeight={220}>
        <Stack as="ol" gap="none" style={{ listStyle: "none", margin: 0, padding: "var(--sn-space-3)" }}>
          {faixas.map((f, i) => (
            <Stack as="li" key={f} direction="row" justify="between" wrap={false} style={{ padding: "var(--sn-space-2) var(--sn-space-1)" }}>
              <Text>{\`\${i + 1}. \${f}\`}</Text>
              <Text tone="faint">{\`\${2 + (i % 3)}:\${String((7 * i) % 60).padStart(2, "0")}\`}</Text>
            </Stack>
          ))}
        </Stack>
      </ScrollArea>
    </Surface>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ScrollArea> = {
  title: "Layout/ScrollArea",
  component: ScrollArea,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: `Rolagem nativa com barra fina de vidro que só aparece no hover, no foco e enquanto rola. A área recebe foco de teclado e precisa de \`label\`.`,
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ScrollArea> = { render: () => <LiveExample code={code} /> };
