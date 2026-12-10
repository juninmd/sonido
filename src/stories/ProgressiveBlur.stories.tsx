import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { ProgressiveBlur } from "../index";

const code = `function Demo() {
  return (
    <div style={{ position: "relative", height: 240, overflow: "hidden" }}>
      <Stack gap="sm">
        {Array.from({ length: 10 }, (_, i) => (
          <Text key={i}>Linha {i + 1}: o conteúdo continua por baixo da barra.</Text>
        ))}
      </Stack>
      <ProgressiveBlur size={110} />
    </div>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof ProgressiveBlur> = {
  title: "Superfícies/ProgressiveBlur",
  component: ProgressiveBlur,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component: "Desfoque que cresce até a borda, sem corte duro.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof ProgressiveBlur> = { render: () => <LiveExample code={code} /> };
