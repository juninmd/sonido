import type { Meta, StoryObj } from "@storybook/react-vite";
import { LiveExample } from "../../.storybook/live";
import { LevelBadge } from "../index";

const code = `function Demo() {
  return (
    <Stack direction="row" gap="sm" align="center">
      <LevelBadge level="A1" tone="aqua" description="Iniciante" />
      <LevelBadge level="B1" tone="gold" description="Intermediário" />
      <LevelBadge level="C1" tone="violet" description="Avançado" />
    </Stack>
  );
}

render(<Demo />);
`;

const meta: Meta<typeof LevelBadge> = {
  title: "Aprendizagem/LevelBadge",
  component: LevelBadge,
  parameters: {
    sonido: { code },
    docs: {
      description: {
        component:
          "Selo curto de nível (A1, B2, Lv. 12) com o significado no `title` e no nome acessível. Usa os tons do design system, então funciona nos oito temas.",
      },
    },
  },
};
export default meta;

export const Exemplo: StoryObj<typeof LevelBadge> = { render: () => <LiveExample code={code} /> };
